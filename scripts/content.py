"""Compile editable rules into static HTML. No runtime dependencies or build needed to host."""
from pathlib import Path
import re,html
root=Path(__file__).resolve().parent.parent

def inline(s):
 return re.sub(r'\*\*(.+?)\*\*',r'<strong>\1</strong>',html.escape(s.strip()))
def markdown(s):
 out=[]
 for block in re.split(r'\n\s*\n',s.strip()):
  lines=block.strip().splitlines()
  if all(line.startswith('- ') for line in lines):out.append('<ul>'+''.join('<li>'+inline(line[2:])+'</li>' for line in lines)+'</ul>')
  elif re.match(r'^#+ ',block):out.append('<h4>'+inline(re.sub(r'^#+\s*','',block))+'</h4>')
  else:out.append('<p>'+inline(' '.join(lines))+'</p>')
 return '\n'.join(out)
def chapters(file,prefix):
 s=(root/'content'/file).read_text()
 matches=list(re.finditer(r'^#{1,3} ([0-9]+\. [^\n]+)$',s,re.M))
 details=[];links=[]
 for i,m in enumerate(matches):
  title=m.group(1).strip();ident=f'{prefix}-{i+1}'
  body=s[m.end():matches[i+1].start() if i+1<len(matches) else len(s)]
  details.append(f'<details class="rule-chapter" id="{ident}"><summary>{inline(title)}<span aria-hidden="true">+</span></summary><div class="rule-copy">{markdown(body)}</div></details>')
  links.append(f'<a href="#{ident}" data-rule-link>{inline(title)}</a>')
 return '\n'.join(details),'\n'.join(links)

groups = [
 ('mod-rules', 'Правила модификаций', [('mod-rules.md','mod-rule','Правила использования модификаций на сервере Minecraft')]),
 ('game-rules', 'Правила игры', [('game-rules.md','game-rule','Правила игры')]),
 ('city-rules', 'Правила города', [('city-rules.md','city-rule','Регламент центрального города')]),
]
buttons=[]; panels=[]
for i,(ident,label,files) in enumerate(groups):
 selected='true' if i == 0 else 'false'
 buttons.append(f'<button id="tab-{ident}" role="tab" aria-selected="{selected}" aria-controls="{ident}" tabindex="{0 if i == 0 else -1}">{label}</button>')
 nav=[]; body=[]
 for file,prefix,title in files:
  details,links=chapters(file,prefix)
  nav.append(f'<p>{title}</p>{links}')
  body.append(f'<section aria-labelledby="{prefix}-title"><h3 class="rules-group-title" id="{prefix}-title">{title}</h3>{details}</section>')
 hidden='' if i == 0 else ' hidden'
 panels.append(f'<div id="{ident}" role="tabpanel" aria-labelledby="tab-{ident}" tabindex="0"{hidden}><div class="rules-layout"><nav class="rules-nav" aria-label="Оглавление: {label}">{"".join(nav)}</nav><div class="rules-body">{"".join(body)}</div></div></div>')
content = ('<div id="rules" class="panel" role="tabpanel" aria-labelledby="tab-rules" tabindex="0" hidden>'
 '<p class="eyebrow">БЕРЕЖЁМ МИР, УВАЖАЕМ ДРУГ ДРУГА</p>'
 '<div class="rules-heading"><h2>Правила сервера</h2><button type="button" class="rules-toggle" id="rules-toggle">Развернуть все главы</button></div>'
 '<div class="rules-tabs" role="tablist" aria-label="Разделы правил">'+''.join(buttons)+'</div>'+''.join(panels)+'</div>\n')
# Update only rules; preserve Seasons and all other hand-edited sections.
p=(root/'dist/index.html') if (root/'dist/index.html').exists() else (root/'index.html')
s=p.read_text(encoding='utf-8');start=s.index('<div id="rules"');end=s.index('<div class="join">',start)
p.write_text(s[:start]+content+s[end:], encoding='utf-8')
