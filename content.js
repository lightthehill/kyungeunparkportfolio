/* ==========================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.
   Change the words, save, then refresh the website in your browser.

   Three rules:
   1. Keep the quote marks around words:   "like this"
      Longer texts use backticks instead:  `like this`   (press Enter freely inside)
   2. Keep the comma at the end of each line and after each  }
   3. To leave something out, leave it empty:  ""

   TO ADD A NEW ARTWORK
   Copy one whole block, from  {  to  },  , paste it below another one,
   and change the words. It appears on the works page by itself.

   TO ADD A PICTURE
   Put the picture in the "images" folder, then write its name:
   image: "images/bus.jpg"        (a grey box shows until you do)

   HOW BIG THE PICTURE IS
   size: 100  is as wide as the English + Korean texts together. Bigger number,
   bigger picture (up to 120). Big works are about 100-110, small ones about 25-45.
   A picture never gets taller than the screen. No size line means 100.

   IF THE PHOTO HAS WHITE SPACE AROUND THE ARTWORK
   "crop" hides it:
   crop: [3, 6, 3, 4]             (how much to hide, in %: top, right, bottom, left)
   No white space? Then delete the crop line.
   If you change a picture, change or delete its crop line too.
   ========================================================================== */

const CONTENT = {

  name: "Kyungeun Park",

  /* ---------------------------------------------------------------- WORKS */

  works: [

    {
      category: "painting",
      place: [717, 650.5],
      color: "#f7931e",
      artworks: [

        {
          title: "inside the bus",
          place: [550, 494],
          lineTo: "i love watermelon seeds",
          koreanTitle: "버스 풍경",
          captionLeft: `2026
animal glue and oriental painting pigments on cotton
164 × 234 cm`,
          captionRight: `2026
광목에 아교, 동양화 채색
164 × 234 cm`,
          image: "images/bus.jpg",
          size: 110,
          crop: [3, 5, 3, 4],
          textLeft: `An unforgettable sunset seen from the bus, and countless cups of tea.`,
          textRight: `버스에서 본 잊을 수 없는 노을 그리고 무수히 많이 마신 차들.`,
          /* As many as you like. An empty "" shows a grey box.
             With no pictures at all,  []  , this section is hidden. */
          installationViews: ["images/install2.jpg", "images/install1.jpg"],
        },

        {
          title: "teacup universe",
          place: [763.5, 440],
          lineTo: "",
          koreanTitle: "찻잔 우주",
          captionLeft: `2026
animal glue and oriental painting pigments on cotton
164 x 200 cm`,
          captionRight: `2026
광목에 아교, 동양화 채색
164 x 200 cm`,
          image: "images/teacupuniverses.jpg",
          size: 100,
          crop: [0, 6, 0, 9],
          textLeft: `Stars and planets orbiting around a tea cup.`,
          textRight: `별과 행성들, 찻잔 주위를 공전한다.`,
          installationViews: ["images/install2.jpg", "images/install1.jpg"],
        },

        {
          title: "sunset and birds",
          place: [648, 463],
          lineTo: "",
          koreanTitle: "노을 지는 강가에서 원을 그리는 새들",
          captionLeft: `2026
animal glue and oriental painting pigments on cotton
164 x 234 cm`,
          captionRight: `2026
광목에 아교, 동양화 채색
164 x 234 cm`,
          image: "images/birds.jpg",
          size: 110,
          crop: [2.5, 4.5, 0, 4.5],
          textLeft: `Me, coyote and a fox at a lake where seagulls are circling the sky.`,
          textRight: `나, 코요테와 여우. 새들이 원을 그리는 강가에서.`,
          installationViews: ["images/install2.jpg", "images/install1.jpg"],
        },

        {
          title: "a world pass the eyes",
          place: [780, 557],
          lineTo: "",
          koreanTitle: "눈동자 너머로 보이는 세계",
          captionLeft: `2026
white clay and oriental painting pigments on paper
22.0 x 27.3 cm (x3)`,
          captionRight: `2026
켄트지에 백토, 동양화 채색 
22.0 x 27.3 cm (x3)`,
          image: "images/passtheeyes.jpg",
          size: 100,
          crop: [39, 16.5, 34, 16],
          textLeft: `When I look into someone's eye, I see another world far far away.`,
          textRight: `누군가의 눈을 보다보면, 더 멀리 있는 세계가 보인다.`,
          installationViews: [],
        },

        {
          title: "star, rock, light",
          place: [671, 583],
          lineTo: "the sun and I",
          koreanTitle: "별, 돌, 빛",
          captionLeft: `2026
white clay and oriental painting pigments on paper
22.7 x 15.8 cm (x2)`,
          captionRight: `2026
켄트지에 백토, 동양화 채색
22.7 x 15.8 cm (x2)`,
          image: "images/star rock.jpg",
          size: 45,
          crop: [30, 31.2, 33.2, 33.9],
          textLeft: `I had a star and a rock on my hands.`,
          textRight: `내 손 위 별과 돌.`,
          installationViews: [],
        },

        {
          title: "i love watermelon seeds",
          place: [375.5, 627],
          lineTo: "",
          koreanTitle: "수박씨를 사랑해",
          captionLeft: `2026
animal glue and oriental painting pigments on cotton
230 x 110 cm`,
          captionRight: `2026
광목에 아교, 동양화 채색
230 x 110 cm`,
          image: "images/seed.jpg",
          size: 44,
          crop: [3.5, 37, 1.5, 36.5],
          textLeft: `Moons and a watermelon seed.`,
          textRight: `여러 달들과 수박씨`,
          installationViews: [],
        },

        {
          title: "the sun and I",
          place: [456, 750],
          lineTo: "",
          koreanTitle: "태양과 나",
          captionLeft: `2026
white clay and oriental painting pigments on paper
59 x 84 cm`,
          captionRight: `2026
켄트지에 백토, 동양화 채색
59 x 84 cm`,
          image: "images/me and sun.jpg",
          size: 70,
          crop: [20.6, 19.4, 17.5, 19.1],
          textLeft: ``,
          textRight: ``,
          installationViews: [],
        },

        {
          title: `dark blue living room
and plants`,
          place: [722, 700],
          lineTo: "facing the sun",
          koreanTitle: "거실의 남색 벽지와 화분",
          captionLeft: `2026
animal glue and oriental painting pigments on hanji
135 × 210 cm`,
          captionRight: `2026
연선지에 아교, 동양화 채색
135 × 210 cm`,
          image: "images/bluelivingroom.jpg",
          textLeft: `Dark blue living room, plants and a deer. The hanji is so thin that if you put one upon another, the painting below shows within.  `,
          textRight: `거실의 남색 벽지와 화분, 그리고 사슴. 연선지가 너무 얇아서 두 장을 겹쳐놓으면 아래 그림이 비친다. `,
          installationViews: ["images/room install 1.jpeg","images/room install 2.jpeg",/*"images/installhanji4.jpeg"*/,"images/install hanji2.jpeg"],
        },

        {
          title: "facing the sun",
          place: [607, 794],
          lineTo: "",
          koreanTitle: "햇빛과 맞대기",
          captionLeft: `2026
animal glue and oriental painting pigments on hanji
151 x 101 cm`,
          captionRight: `2026
연선지에 아교, 동양화 채색
151 x 101 cm`,
          image: "images/facing the sun.jpg",
          size: 61,
          crop: [9, 12, 8.8, 12],
          textLeft: ``,
          textRight: ``,
          installationViews: [],
        },

        {
          title: "white dwarf star",
          place: [927, 721],
          lineTo: "",
          koreanTitle: "백색외성",
          captionLeft: `2026
oriental painting pigments on hanji
15 x 15 cm`,
          captionRight: `2026
연선지에 동양화 채색
15 x 15 cm`,
          image: "images/whitedwarf.jpg",
          size: 37,
          textLeft: `Hanji collage. Cut out hanji paintings layered and backed on top of each other.`,
          textRight: `한지 콜라주. 한지 조각들을 오려서 겹치고, 배접했다.`,
          installationViews: ["images/white dwarf install.jpeg"],
        },

        {
          title: "star and bird",
          place: [889.5, 744],
          lineTo: "abstract",
          koreanTitle: "별과 새",
          captionLeft: `2026
oriental painting pigments on hanji
22.7 × 15.8 cm`,
          captionRight: `2026
연선지에 동양화 채색
22.7 × 15.8 cm`,
          image: "images/star bird.jpg",
          size: 25,
          textLeft: `Hanji collage. Cut out hanji paintings layered and backed on top of each other.`,
          textRight: `한지 콜라주. 한지 조각들을 오려서 겹치고, 배접했다.`,
          installationViews: ["images/star bird install.jpeg"],
        },

        {
          title: "abstract",
          place: [791.5, 778],
          lineTo: "",
          koreanTitle: "추상",
          captionLeft: `2026
oriental painting pigments on hanji
25 x 25 cm`,
          captionRight: `2026
연선지에 동양화 채색
25 x 25 cm`,
          image: "images/abstract.jpg",
          size: 37,
          textLeft: `Hanji collage. Cut out hanji paintings layered and backed on top of each other.`,
          textRight: `한지 콜라주. 한지 조각들을 오려서 겹치고, 배접했다.`,
          installationViews: [],
        },

        /* place   = where the title sits: [from the left, from the top].
                     The page counts as 2000 wide and 1125 tall.
                     Delete the "place" line and a free spot is found for you.
           lineTo  = draws a thin line to another title. Write that title exactly,
                     or leave it as "".
           color   = (above) the colour of all titles in this category. */

      ],
    },

    {
      category: "animation",
      place: [1380, 529],
      color: "#29abe2",
      artworks: [

        {
          title: "going back to the start",
          place: [1462, 482],
          lineTo: "",
          koreanTitle: "시작으로 되돌아가기",
          captionLeft: `2024
animation
3m 15s`,
          captionRight: `2024
애니메이션
3분 15초`,
          image: "images/animation.jpeg",
          textLeft: `[link](https://youtu.be/vaPbOPkFJKg?si=1jluGtH1pFFqjJJm)`,
          textRight: ``,
          installationViews: [],
        },

      ],
    },

    {
      category: "illustration",
      place: [1294, 694],
      color: "#8cc63f",
      artworks: [

        {
          title: "memories",
          place: [1236, 730],
          lineTo: "",
          koreanTitle: "기억들",
          captionLeft: `2025
watercolor on paper
21 x 29.7 cm`,
          captionRight: `2025
종이에 수채
21 x 29.7 cm`,
          image: "images/memories.jpg","images/memories2.jpg"
          textLeft: ``,
          textRight: ``,
          installationViews: [],
        },

      ],
    },

  ],

  /* ------------------------------------------------------------ STATEMENT */

  statement: {
    headingLeft: "artist statement",
    titleLeft: "Overlapping Light and Times",
    textLeft: `My work begins when I want to bring something from another time and space into the present.

Living abroad as a child, and later as an exchange student, left me with both the sense of longing and the overlap of time and space. In our minds, we move back and forth between past, present, and future. We experience this physically, as light crosses a space as vast as the universe to show us scenes from the distant past.

Drawings, photographs, images drawn from novels, and astronomical and abstract images coexist on a single surface. I work by applying many layers of pale color to cotton cloth, thin hanji (traditional Korean paper) heavily sized with animal glue, and paper coated with white clay. With each new layer, the paint may wash away or run, creating new impressions. The resulting images, in which past and present, everyday life and the cosmos translucently overlap, reveal the way I experience the world.`,

    headingRight: "작가 노트",
    titleRight: "겹쳐진 빛과 시간들",
    textRight: `다른 시공간의 것을 현재로 불러오고 싶을 때 작업이 시작된다.

어린 시절의 해외 거주와 교환학생을 통해 경험한 공간의 이동은 그리움과 함께 시공간의 중첩을 느끼게 했다. 우리는 의식 속에서 과거, 현재, 미래를 오간다. 빛이 우주와 같은 거대한 공간을 건너며 먼 과거의 풍경을 보여주듯, 물리적으로도 서로 다른 시간들을 마주한다.

드로잉, 사진, 소설에서 추출한 이미지, 천문학적·추상적 이미지들이 한 화면에 공존한다. 작업은 강하게 반수한 광목, 얇은 한지, 백토를 칠한 종이 위에 연한 색의 레이어를 여러 번 겹쳐 칠하면서 진행된다. 덧칠할 때마다 물감이 지워지고 흘러내리며 새로운 인상이 만들어지기도 한다. 과거와 현재, 일상과 우주의 시간이 반투명하게 포개지는 화면은 내가 세상을 경험하는 방식을 보여준다.`,
  },

  /* ------------------------------------------------------------------- CV */

  cv: {
    headingLeft: "CV",
    titleLeft: "Kyungeun Park",
    textLeft: `b. 2003, based in Seoul

Education
present, BFA candidate, Oriental Painting, Hongik University, Seoul, Korea
2024 Exchange Student, Kingston University, UK

Group Exhibitions
2026 truehood, Hongik Museum of Art, Seoul
2023 Today, Made from Yesterday (어제로 지어낸 오늘), Hongik Museum of Art, Seoul`,

    headingRight: "이력",
    titleRight: "박경은",
    textRight: `b. 2003, 서울 거주 및 활동

학력
현 홍익대학교 동양화과 학사 재학
2024 영국 Kingston University 교환학생

단체전
2026, truehood, 홍익대학교 현대미술관, 서울
2023, 어제로 지어낸 오늘, 홍익대학교 현대미술관, 서울`,
  },

  /* -------------------------------------------------------------- CONTACT */

  contact: {
    heading: "contact",
    lines: [
      { text: "@else_wrk", link: "https://www.instagram.com/else_wrk" },
      { text: "kekarenpark@gmail.com", link: "mailto:kekarenpark@gmail.com" },
    ],
  },

};
