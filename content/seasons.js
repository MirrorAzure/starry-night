window.STARRY_ARCHIVE = {
  mysteryItem: {
    name: 'Таинственный предмет',
    icon: 'unknown_object',
    description: '<p>Пока никому не известно, что скрыто под вуалью. Ждите, когда Вселенная явит свои тайны!</p>'
  },
  current: 's1',
  seasons: [{
    id: 's1',
    title: 'Сезон 1',
    description: '<p>Первая страница в истории Starry Night! Пройдёт несколько сезонов, и эти предметы будут стоить целое состояние! Не забудьте обзавестись парочкой!</p>',

    mysteryCount: 0,
    items: [
      {
      name: 'Зелёный чай',
      icon: 'green_tea',
      description: '<p>Согревает теплом тело и душу.</p>',
      recipe: {
        type: 'brewing',
        ingredient: ['oak_leaves', 'Листья азалии'],
        base: ['water_bottle', 'Бутылочка воды'],
        fuel: ['blaze_powder', 'Огненный порошок']
      }
    },
    {
      name: 'Габагул',
      icon: 'gabagool',
      description: `
      <p>Легендарное лакомство из Нью-Джерси. Есть нужно прямо из холодильника, с максимально серьёзным лицом. Почувствуйте себя настоящим мафиозо!</p>
      <blockquote lang="en"><i>Over here!</i></blockquote>
      `,
      recipe: {
        type: 'crafting',
        shapeless: true,
        slots: [['porkchop', 'Сырая свинина'], ['sugar', 'Сахар'], ['brown_mushroom', 'Коричневый гриб']],
        count: 4
      }
    },
    {
      name: 'Янтарный кристалл',
      icon: 'amber_crystal',
      description: `
      <p>Вы чувствуете, как внутри этого кристалла теплится осколок забытого знания.</p>
      <p><b>Способ получения:</b> получить откровение свыше</p>
      <blockquote lang="en">Уникальный коллекционный предмет 2026-го года</blockquote>
      `
    },
    {
      name: '«Aquatic Ambience»',
      icon: 'music_disc_scizzie_aquatic_ambience',
      description: `
      <blockquote lang="en">Если приложить ухо, вы услышите шум моря.</blockquote>
      <p><b>Автор пластинки:</b> DraggyFrog</p>
      <p><b>Исполнитель:</b> Scizzie</p>
      <p><b>Способ получения:</b> скелет убивает крипера</p>
    `
    },
    {
      name: '«Day»',
      icon: 'music_disc_day_no_im_not_a_human',
      description: `
      <blockquote lang="en">Лучше всего слушать, когда вы одни дома.</blockquote>
      <p><b>Автор пластинки:</b> DraggyFrog</p>
      <p><b>Исполнитель:</b> Max Specter</p>
      <p><b>Способ получения:</b> скелет убивает крипера</p>
    `
    },
    {
      name: '«Dr. Robotnik»',
      icon: 'music_disc_dr_robotnik_theme',
      description: `
      <blockquote lang="en">Эта пластинка почему-то постоянно квакает.</blockquote>
      <p><b>Автор пластинки:</b> DraggyFrog</p>
      <p><b>Исполнитель:</b> Sega</p>
      <p><b>Способ получения:</b> скелет убивает крипера</p>
    `
    },
    {
      name: '«Routine»',
      icon: 'music_disc_skee_mask_routine',
      description: `
      <blockquote lang="en">В этой пластинке циркулирует неостановимая сила.</blockquote>
      <p><b>Автор пластинки:</b> enot_π</p>
      <p><b>Исполнитель:</b> Skee Mask</p>
      <p><b>Способ получения:</b> скелет убивает крипера</p>
    `
    },
    {
      name: '«Greenpath»',
      icon: 'music_disc_hollow_knight_greenpath',
      description: `
      <blockquote lang="en">Пахнет травой и жуками.</blockquote>
      <p><b>Автор пластинки:</b> Fullmetal_Tea</p>
      <p><b>Исполнитель:</b> Christopher Larkin</p>
      <p><b>Способ получения:</b> скелет убивает крипера</p>
    `
    }
  ]
  }]
};
