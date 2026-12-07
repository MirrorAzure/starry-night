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

    mysteryCount: 5,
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
      description: '<p>Легендарное лакомство из Нью-Джерси. Есть нужно прямо из холодильника, с максимально серьёзным лицом. Почувствуйте себя настоящим мафиозо!</p><blockquote lang="en"><i>Over here!</i></blockquote>',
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
      description: '<p>Вы чувствуете, как внутри этого кристалла теплится осколок забытого знания.</p> <p><b>Способ получения:</b> получить откровение свыше</p><blockquote lang="en">Уникальный коллекционный предмет 2026-го года</blockquote>'
    }
  ]
  }]
};
