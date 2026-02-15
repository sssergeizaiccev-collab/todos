import { useState } from 'react'
import './App.css'
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';

const todos = [
  {
    "userId": 1,
    "id": 1,
    "title": "delectus autem",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 2,
    "title": "quis ut nam facilis et officia qui",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 3,
    "title": "фугиат вениам минус",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 4,
    "title": "et porro tempora",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 5,
    "title": "laboriosam mollitia et enim quasi adipisci quia Provident Illum",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 6,
    "title": "qui ullamratione quibusdam voluptatem quia omnis",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 7,
    "title": "illo expedita consequatur quia in",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 8,
    "title": "quo adipisci enim quam ut ab",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 9,
    "title": "molestiae perspiciatis ipsa",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 10,
    "title": "illo estratione doloremque quia maiores aut",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 11,
    "title": "vero rerum temporibus dolor",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 12,
    "title": "ipsa repellendus fugit nisi",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 13,
    "title": "et doloremque nulla",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 14,
    "title": "repellendus sunt dolores Architecto voluptatum",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 15,
    "title": "ab voluptatum amet voluptas",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 16,
    "title": "accusamus eos facilis sint et aut voluptatem",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 17,
    "title": "quolaboriosam deleniti aut qui",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 18,
    "title": "dolorum est consequatur ea mollitia in culpa",
    "завершено": false
  },
  {
    "userId": 1,
    "id": 19,
    "title": "molestiae ipsa aut voluptatibus pariatur dolor nihil",
    "завершено": true
  },
  {
    "userId": 1,
    "id": 20,
    "title": "ullam nobis libero sapiente ad optio sint",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 21,
    "title": "suscipit repellat esse quibusdam voluptatem Incident",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 22,
    "title": "distinctio vitae autem nihil ut molestias quo",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 23,
    "title": "et itaque necessitatibus maxime molestiae qui quas velit",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 24,
    "title": "adipisci non ad dicta qui amet quaerat doloribus ea",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 25,
    "title": "voluptas quo tenetur perspiciatis explicabo natus",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 26,
    "title": "aliquam aut quasi",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 27,
    "title": "veritatis pariatur delectus",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 28,
    "title": "nesciunt totam сидеть blanditiis сидеть",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 29,
    "title": "laborum aut in quam",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 30,
    "title": "nemo perspiciatis repellat ut dolor libero commodi blanditiis omnis",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 31,
    "title": "repudiandae totam in est sint facere fuga",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 32,
    "title": "earum doloribus ea doloremque quis",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 33,
    "title": "sint sit aut vero",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 34,
    "title": "porro aut necessitatibus eaque Отличия",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 35,
    "title": "repellendus veritatis molestias dicta incidunt",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 36,
    "title": "исключением являются деленити адиписки волюптатем и другие варианты освещения объявлений",
    "завершено": true
  },
  {
    "userId": 2,
    "id": 37,
    "title": "sunt cum tempora",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 38,
    "title": "totam quia non",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 39,
    "title": "долоремке кибусдам аспериорес либеро испорченный свет, который омнис",
    "завершено": false
  },
  {
    "userId": 2,
    "id": 40,
    "title": "totam atque de nesciunt",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 41,
    "title": "aliquid amet impedit consequatur aspernatur Placeat eaque fugiat suscipit",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 42,
    "title": "rerum perferendis error quia ut Eveniet",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 43,
    "title": "tempore ut sint quis recusandae",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 44,
    "title": "cum debitis quis accusamus doloremque ipsa natus sapiente omnis",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 45,
    "title": "velit soluta adipisci molestias reiciendis harum",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 46,
    "title": "vel voluptatem repellat nihil Placeat Corporis",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 47,
    "title": "nam qui rerum fugiat Accusamus",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 48,
    "title": "sit reprehenderit omnis quia",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 49,
    "title": "ut necessitatibus aut maiores debitis officia blanditiis velit et",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 50,
    "title": "cupiditate necessitatibus ullam aut quis dolor voluptate",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 51,
    "title": "dinctio exercitationem ab doloribus",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 52,
    "title": "nesciunt dolorum quis recusandae ad pariaturratione",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 53,
    "title": "qui Labore est occaecati recusandae aliquid quam",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 54,
    "title": "quis et est ut voluptate quam dolor",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 55,
    "title": "voluptatum omnis minima qui occaecati Provident nulla voluptatemratione",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 56,
    "title": "deleniti ea temporibus enim",
    "завершено": true
  },
  {
    "userId": 3,
    "id": 57,
    "title": "pariatur et magnam ea doloribus similique voluptatem rerum quia",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 58,
    "title": "est dicta totam qui explicabo doloribus qui dignissimos",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 59,
    "title": "perspiciatis velit id Laborum Placeat iusto et aliquam odio",
    "завершено": false
  },
  {
    "userId": 3,
    "id": 60,
    "title": "и это то, что архитектор ut adipisci",
    "завершено": true
  },
  {
    "userId": 4,
    "id": 61,
    "title": "изменить вариант omnis qui sunt",
    "завершено": true
  },
  {
    "userId": 4,
    "id": 62,
    "title": "et Placeat et tempore aspernatur sint numquam",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 63,
    "title": "doloremque aut dolores quidem fuga qui nulla",
    "завершено": true
  },
  {
    "userId": 4,
    "id": 64,
    "title": "voluptas consequatur qui ut quia magnam nemo esse",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 65,
    "title": "fugiat pariaturratione ut asperiores necessitatibus magni",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 66,
    "title": "rerum eum molestias autem voluptatum sit optio",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 67,
    "title": "quia voluptatibus voluptatem quos similique maiores repellat",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 68,
    "title": "aut id perspiciatis voluptatem iusto",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 69,
    "title": "doloribus sint dolorum ab adipisci itaque dignissimos aliquam suscipit",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 70,
    "title": "ut sequi accusantium et mollitia delectus sunt",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 71,
    "title": "aut velit saepe ullam",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 72,
    "title": "preesentium facilis facere quis harum voluptatibus voluptatem eum",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 73,
    "title": "sint amet quia totam corporis qui exercitationem commodi",
    "завершено": true
  },
  {
    "userId": 4,
    "id": 74,
    "title": "expedita tempore nobis Eveniet Laborum Maiores",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 75,
    "title": "occaecati adipisci est possimus totam",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 76,
    "title": "sequi dolorem sed",
    "завершено": true
  },
  {
    "userId": 4,
    "id": 77,
    "title": "maiores aut nesciunt delectus exercitationem vel Предположим, что eligendi at",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 78,
    "title": "reiciendis est magnam amet nemo iste recusandae impedit quaerat",
    "завершено": false
  },
  {
    "userId": 4,
    "id": 79,
    "title": "eum ipsa maxime ut",
    "завершено": true
  },
  {
    "userId": 4,
    "id": 80,
    "title": "tempore molestias dolores rerum sequi voluptates ipsum consequatur",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 81,
    "title": "suscipit qui totam",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 82,
    "title": "voluptations eum voluptas et dicta",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 83,
    "title": "quidem at rerum quis ex aut sit quam",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 84,
    "title": "sunt veritatis ut voluptate",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 85,
    "title": "et quia ad iste a",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 86,
    "title": "инцидент ut saepe autem",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 87,
    "title": "laudantium quae eligendi consequatur quia et vero autem",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 88,
    "title": "vitae aut Exclusiveuri Laboriosam Sint Aliquam et et et Accusantium",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 89,
    "title": "sequi ut omnis et",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 90,
    "title": "molestiae nisi accusantium tenetur dolorem et",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 91,
    "title": "nulla quis consequatur saepe qui id expedita",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 92,
    "title": "во всех трудах",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 93,
    "title": "odio iure consequatur molestiae quibusdam necessitatibus quia sint",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 94,
    "title": "facilis modi saepe mollitia",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 95,
    "title": "vel nihil et molestiae iusto Предположим, что это не так",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 96,
    "title": "nobis suscipit ducimus enim asperiores voluptas",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 97,
    "title": "dolorum Laboriosam eos qui iure aliquam",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 98,
    "title": "debitis accusantium ut quo facilis nihil quis sapiente necessitatibus",
    "завершено": true
  },
  {
    "userId": 5,
    "id": 99,
    "title": "neque voluptatesratione",
    "завершено": false
  },
  {
    "userId": 5,
    "id": 100,
    "title": "кроме того, что ускоряет сладострастие",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 101,
    "title": "explicabo enim cumque porro aperiam occaecati minima",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 102,
    "title": "sed ab consequatur",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 103,
    "title": "non sunt delectus illo nulla tenetur enim omnis",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 104,
    "title": "Exceptionuri non laudantium quo",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 105,
    "title": "totam quia dolorem et illum repellat voluptas optio",
    "завершено": true
  },
  {
    "userId": 6,
    "id": 106,
    "title": "ad illo quis voluptatem temporibus",
    "завершено": true
  },
  {
    "userId": 6,
    "id": 107,
    "title": "preesentium facilis omnis laudantium fugit ad iusto nihil nesciunt",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 108,
    "title": "a eos eaque nihil et exercitationem incidunt delectus",
    "завершено": true
  },
  {
    "userId": 6,
    "id": 109,
    "title": "autem temporibus harum quisquam in culpa",
    "завершено": true
  },
  {
    "userId": 6,
    "id": 110,
    "title": "aut aut ea corporis",
    "завершено": true
  },
  {
    "userId": 6,
    "id": 111,
    "title": "magni Accusantium Labore et id quis Provident",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 112,
    "title": "consectetur impedit quisquam qui deserunt non rerum consequuntur eius",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 113,
    "title": "quia atque aliquam sunt impedit voluptatum rerum takenda nisi",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 114,
    "title": "cupiditate quos possimus corporis quisquam exercitationem beatae",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 115,
    "title": "sed et ea eum",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 116,
    "title": "ipsa dolores vel facilis ut",
    "завершено": true
  },
  {
    "userId": 6,
    "id": 117,
    "title": "sequi quae est et qui qui Eveniet Asperiores",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 118,
    "title": "quia modi consequatur vero fugiat",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 119,
    "title": "corporis ducimus ea perspiciatis iste",
    "завершено": false
  },
  {
    "userId": 6,
    "id": 120,
    "title": "долорем трудиосам вел волюптас и аликвам квази",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 121,
    "title": "изобретать aut nihil minima laudantium hic qui omnis",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 122,
    "title": "предусмотрительный aut nobis culpa",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 123,
    "title": "esse et quis iste est Earum Aut Impedit",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 124,
    "title": "идентификатор того, что связано",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 125,
    "title": "aut quasi autem iste tempore illum possimus",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 126,
    "title": "ut asperiores perspiciatis veniam ipsum rerum saepe",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 127,
    "title": "voluptatem libero consectetur rerum ut",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 128,
    "title": "eius omnis est qui voluptatem autem",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 129,
    "title": "rerum culpa quis harum",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 130,
    "title": "nulla aliquid Eveniet Harum Laborum libero псевдоним ut unde",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 131,
    "title": "qui ea Incident quis",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 132,
    "title": "qui molestiae voluptatibus velit iure harum quisquam",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 133,
    "title": "et Labore Eos Enim Rerum Consequatur Sunt",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 134,
    "title": "molestiae doloribus et Laborum quod ea",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 135,
    "title": "facere ipsa name eum voluptates reiciendis vero qui",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 136,
    "title": "asperiores illo tempora fuga sed ut quasi adipisci",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 137,
    "title": "qui sit non",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 138,
    "title": "placeat minima consequatur rem qui ut",
    "завершено": true
  },
  {
    "userId": 7,
    "id": 139,
    "title": "consequatur doloribus id possimus voluptas a voluptatem",
    "завершено": false
  },
  {
    "userId": 7,
    "id": 140,
    "title": "aut consectetur in blanditiis deserunt quia sed Laboriosam",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 141,
    "title": "explicabo consectetur debitis voluptates quas quae culpa rerum not",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 142,
    "title": "maiores accusantium Architecto necessitatibus reiciendis ea aut",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 143,
    "title": "eum non recusandae cupiditate animi",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 144,
    "title": "ut eum exercitationem sint",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 145,
    "title": "beatae qui ullam incidunt voluptatem non nisi aliquam",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 146,
    "title": "molestiae suscipitratione nihil odio libero impedit vero totam",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 147,
    "title": "eum itaque quod reprehenderit et facilis dolor autem ut",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 148,
    "title": "esse quas et quasi exercitationem",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 149,
    "title": "animi voluptas quod perferendis est",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 150,
    "title": "eos amet tempore laudantium fugit a",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 151,
    "title": "accusamus adipisci dicta qui quo ea explicabo sed vero",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 152,
    "title": "odit eligendi recusandae doloremque cumque not",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 153,
    "title": "ea aperiam consequatur qui repellat eos",
    "завершено": false
  },
  {
    "userId": 8,
    "id": 154,
    "title": "rerum non ex sapiente",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 155,
    "title": "voluptatem nobis consequatur et takenda magnam",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 156,
    "title": "nam quia quia nulla repellat takenda quibusdam sit nobis",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 157,
    "title": "долорем вениам кисквам пустынный репеллендус",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 158,
    "title": "debitis vitae delectus et Harum Accusamus aut deleniti a",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 159,
    "title": "debitis adipisci quibusdam aliquam sed dolore ea praesentium nobis",
    "завершено": true
  },
  {
    "userId": 8,
    "id": 160,
    "title": "et praesentium aliquam est",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 161,
    "title": "ex hic consequuntur Earum omnis alias ut occaecati culpa",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 162,
    "title": "omnis Laboriosam Molestias Animi Sunt Dolore",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 163,
    "title": "natus corrupti maxime laudantium et voluptatem Laboriosam Odit",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 164,
    "title": "reprehenderit quos aut aut consequatur est sed",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 165,
    "title": "fugiat perferendis sed aut quidem",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 166,
    "title": "quos quo possimus suscipit minima ut",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 167,
    "title": "et quis minus quo a asperiores molestiae",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 168,
    "title": "recusandae quia qui sunt libero",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 169,
    "title": "ea odio perferendis officiis",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 170,
    "title": "quisquam aliquam quia doloribus aut",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 171,
    "title": "fugiat aut voluptatibus коррупции deleniti velit iste odio",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 172,
    "title": "et Provident amet rerum consectetur et voluptatum",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 173,
    "title": "harum ad aperiam quis",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 174,
    "title": "similique aut quo",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 175,
    "title": "laudantium eius officia perferendis Provident perspiciatis asperiores",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 176,
    "title": "magni soluta corrupti ut maiores rem quidem",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 177,
    "title": "et Placeat temporibus voluptas est tempora quos quibusdam",
    "завершено": false
  },
  {
    "userId": 9,
    "id": 178,
    "title": "nesciunt itaque commodi tempore",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 179,
    "title": "omnis consequuntur cupiditate impedit itaque ipsam quo",
    "завершено": true
  },
  {
    "userId": 9,
    "id": 180,
    "title": "debitis nisi et dolorem repellat et",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 181,
    "title": "ut cupiditate sequi aliquam fuga maiores",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 182,
    "title": "изобретать saepe cumque et aut illum enim",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 183,
    "title": "omnis nulla eum aliquam Differentio",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 184,
    "title": "molestias modi perferendis perspiciatis",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 185,
    "title": "voluptes dignissimos sed doloribus animi quaerat aut",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 186,
    "title": "explicabo odio est et et",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 187,
    "title": "consequuntur animi possimus",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 188,
    "title": "vel Non Beatae est",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 189,
    "title": "culpa eius et voluptatem et et",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 190,
    "title": "accusamus sint iusto et voluptatem exercitationem",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 191,
    "title": "temporibus atque Differentio omnis eius impedit tempore molestias pariatur",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 192,
    "title": "ut quas possimus exercitationem sint voluptates",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 193,
    "title": "rerum debitis voluptatem qui Eveniet Tempora Differentio a",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 194,
    "title": "sed ut vero sit molestiae",
    "завершено": false
  },
  {
    "userId": 10,
    "id": 195,
    "title": "rerum ex veniam mollitia voluptatibus pariatur",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 196,
    "title": "consequuntur aut fugit similique",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 197,
    "title": "dignissimos quo nobis Earum saepe",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 198,
    "title": "quis eius est sint explicabo",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 199,
    "title": "numquam repellendus a magnam",
    "завершено": true
  },
  {
    "userId": 10,
    "id": 200,
    "title": "ipsam aperiam voluptates qui",
    "завершено": false
  }
];

const App = () => {
  const [posts, setPosts] = useState(todos);

  const onAdd = (title) => {
    setPosts([...posts, {
      userId: 10,
      id: Date.now(),
      title,
      complated: false,
    }
    ])
  }

  const onDelete = (id) => {
    const newPost = posts.filter(post => post.id !== id);
    setPosts(newPost);
  };

  const onUpdate = (id) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === id ? {...post, title: 'update title'} : post
      ),
    );
  };

  return (
    <div className='app'>
      <h1>Количество постов-{posts.length}</h1>

      <AddTodo onAdd={onAdd}></AddTodo>

      <TodoList 
      posts={posts}
      onDelete={onDelete}
      onUpdate={onUpdate}
      ></TodoList>     
    </div>
  )
}

export default App;