/**
 * BASQUE NIGHT TALES — script.js
 * Optimized, encapsulated, and accessible interactive script.
 */

(function () {
  'use strict';

  // ---- TALE DATA (fox tale uses illustrations, others text-only) ----
  const TALES = [
    {
      id: 0,
      category: 'basque',
      num: {
        basque: 'I. Ipuina',
        georgian: 'ზღაპარი I',
        english: 'Tale I'
      },
      title: {
        basque: 'Ipurtargia eta Axeria',
        georgian: 'ციცინათელა და მელა',
        english: 'The Firefly and the Fox'
      },
      bg: 'assets/images/firefly/fox_background3.svg',
      ending: {
        basque: '"Argirik txikienak ere itzalik ilunena gaindi dezake."',
        georgian: '"ყველაზე პატარა შუქსაც კი შეუძლია აჯობოს ყველაზე ბნელ ჩრდილს."',
        english: '"Even the smallest light can outwit the darkest shadow."'
      },
      beats: [
        {
          img: 'assets/images/firefly/fox_background1.svg',
          text: {
            basque: 'Euskal Herriko baso goroldiotsuetan barrena, ipurtargi txiki batek iluntasuna margotzen zuen bere argi urreztatu beroarekin.',
            georgian: 'ბასკეთის ხავსიან ტყეებში, პატარა ციცინათელა თავისი თბილი, ოქროსფერი შუქით ხატავდა სიბნელეს.',
            english: 'Deep in the mossy forests of the Basque Country, a tiny Firefly painted the darkness with his warm, golden light.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Gauero antzinako haritzen artean egiten zuen dantza, eta zuhaitz bakoitza argiagoa zirudien bera ezagutzeagatik soilik.',
            georgian: 'ყოველ ღამით ის ცეკვავდა უძველეს მუხებს შორის და ყოველი ხე უფრო კაშკაშა ჩანდა მხოლოდ მისი გაცნობის გამო.',
            english: 'Every night he danced among the ancient oaks, and every tree seemed brighter just for knowing him.'
          }
        },
        {
          img: 'assets/images/firefly/fox_background2.svg',
          text: {
            basque: 'Baina itzal bat begira zegoen — azeri gose bat, buztan laranja harro eta bihurrikeriaz beteriko bihotza zituena.',
            georgian: 'მაგრამ ერთი ჩრდილი უთვალთვალებდა — მშიერი მელა ფუმფულა ნარინჯისფერი კუდითა და ოინებით სავსე გულით.',
            english: 'But one shadow was watching — a hungry Fox with a bushy orange tail and a heart full of mischief.'
          }
        },
        {
          img: null,
          text: {
            basque: '"Mesedez, azeri jatorra," xuxurlatu zuen ipurtargiak. "Ez itzali nire argia. Gau ilunetan zehar gida zaitzaket."',
            georgian: '"გთხოვ, კეთილო მელავ," ჩაჩურჩულა ციცინათელამ. "ნუ ჩამიქრობ შუქს. მე შემიძლია გაგიძღვე ყველაზე ბნელ ღამეებში."',
            english: '"Please, kind Fox," the Firefly whispered. "Do not put out my light. I can guide you through the darkest nights."'
          }
        },
        {
          img: 'assets/images/firefly/fox_background3.svg',
          text: {
            basque: 'Azeriak barre besterik ez zuen egin — txori loak beren adarretatik sakabanatu zituen soinu zorrotza.',
            georgian: 'მელამ მხოლოდ გაიცინა — ბასრმა ხმამ ტოტებიდან მძინარე ჩიტები დააფრთხო.',
            english: 'The Fox only laughed — a sharp sound that scattered the sleeping birds from their branches.'
          }
        },
        {
          img: null,
          text: {
            basque: '"Orduan ireki ahoa zabal," esan zuen ipurtargi argiak, "eta barrura saltatuko dut — otordu dotorea azeri dotore batentzat."',
            georgian: '"მაშინ პირი ფართოდ გააღე," თქვა ჭკვიანმა ციცინათელამ, "და პირდაპირ შიგნით ჩავხტები — გემრიელი ლუკმა მშვენიერი მელასთვის."',
            english: '"Then open wide," said the clever Firefly, "and I will jump right in — a graceful meal for a fine fox."'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_4.svg',
          text: {
            basque: 'Azeri ergelak masailezurrak ireki zituen, eta ipurtargiak flash urreztatu itsugarri bat egin zuen, bera estropezu eginez utziz.',
            georgian: 'სულელმა მელამ ხახა გააღო და ციცინათელა დააბრმავებელ ოქროსფერ ნათებად აფეთქდა, რამაც მელა დააბნია.',
            english: 'The foolish Fox opened his jaws, and the Firefly burst into a blinding golden flash that left him stumbling.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Azeriak berriro ikusi ahal izan zuenerako, ipurtargia hostoen goialdetik kliskatzen ari zen izar txiki bat besterik ez zen — betiko aske.',
            georgian: 'სანამ მელა მხედველობას დაიბრუნებდა, ციცინათელა უკვე ფოთლებიდან მომციმციმე პატარა ვარსკვლავად ქცეულიყო — სამუდამოდ თავისუფალი.',
            english: 'By the time the Fox could see again, the Firefly was just a tiny star winking from high in the leaves — free forever.'
          }
        }
      ]
    },
    {
      id: 1,
      category: 'basque',
      num: {
        basque: 'II. Ipuina',
        georgian: 'ზღაპარი II',
        english: 'Tale II'
      },
      title: {
        basque: 'Basajaunaren Oparia',
        georgian: 'ბასაჟაუნის საჩუქარი',
        english: "The Basajaun's Gift"
      },
      bg: 'assets/images/backgrounds/forest_2.svg',
      ending: {
        basque: '"Basoak denok elikatzen gaitu. Ez ahaztu inoiz aurretik etorri zirenak."',
        georgian: '"ტყე ყველას გვკვებავს. არასოდეს დაივიწყოთ ისინი, ვინც ჩვენამდე იყვნენ."',
        english: '"The forest feeds us all. Never forget those who came before."'
      },
      beats: [
        {
          img: 'assets/images/Basajaun/basajaun_1.svg',
          text: {
            basque: 'Duela asko Pirinio garaietan, Basajaun izeneko erraldoi iletsu handi bat bizi zen — Basoko Jauna.',
            georgian: 'დიდი ხნის წინ მაღალ პირენეებში ცხოვრობდა დიდი ბანჯგვლიანი გიგანტი, სახელად ბასაჟაუნი — ტყის უფალი.',
            english: 'Long ago in the high Pyrenees, there lived a great shaggy giant called the Basajaun — the Lord of the Forest.'
          }
        },
        {
          img: 'assets/images/Basajaun/untxia_1.svg',
          text: {
            basque: 'Basatia eta ozena zen, eta animaliek beldurra zioten — inoiz ihes egiten ez zuen untxi txiki eta bitxi bat izan ezik.',
            georgian: 'ის იყო ველური და ხმაურიანი, და ცხოველებს მისი ეშინოდათ — გარდა ერთი პატარა, ცნობისმოყვარე კურდღლისა, რომელიც არასოდეს გარბოდა.',
            english: 'He was wild and loud, and the animals feared him — all except one small, curious Rabbit who never ran away.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_1.svg',
          text: {
            basque: 'Negu gogor batean, lunak herria lurperatu zuen eta jendeak ez zuen zer janik.',
            georgian: 'ერთ მკაცრ ზამთარს თოვლმა დაფარა სოფელი და ხალხს საჭმელი აღარაფერი დარჩა.',
            english: 'One bitter winter, snow buried the village and the people had nothing left to eat.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_2.svg',
          text: {
            basque: '"Mesedez, Basajaun handia," deitu zuen untxi txikiak mjegunean gora. "Haurrak gose dira. Lagundu al dezakezu?"',
            georgian: '"გთხოვ, დიდო ბასაჟაუნ," დაუძახა პატარა კურდღელმა ნისლში. "ბავშვები მშივრები არიან. შეგიძლია დაგვეხმარო?"',
            english: '"Please, great Basajaun," the little Rabbit called up into the mist. "The children are hungry. Can you help?"'
          }
        },
        {
          img: 'assets/images/Basajaun/basajaun_2.svg',
          text: {
            basque: 'Basajaunek marmar egin eta buru goroldiotsu izugarria hazkatu zuen. Gero, poliki-poliki, hymen egin zuen.',
            georgian: 'ბასაჟაუნმა ჩაიდუდუნა და თავისი უზარმაზარი ხავსიანი თავი მოიქექა. მერე, ნელ-ნელა, გაიღიმა.',
            english: 'The Basajaun grumbled and scratched his enormous mossy head. Then, slowly, he smiled.'
          }
        },
        {
          img: 'assets/images/Basajaun/basajaun_3.svg',
          text: {
            basque: 'Bere armarrian sakon sartu eta haziak atera zituen — garia, artoa eta zekalea — mila uzta jasotzeko adina.',
            georgian: 'მან ღრმად ჩაყო ხელი თავის დიდ ლაბადაში და ამოიღო თესლები — ხორბალი, სიმინდი და ჭვავი — ათასი მოსავლისთვის საკმარისი.',
            english: 'He reached deep into his great coat and pulled out seeds — wheat, corn, and rye — enough for a thousand harvests.'
          }
        },
        {
          img: 'assets/images/Basajaun/basajaun_4.svg',
          text: {
            basque: '"Landatu hauek," esan zuen emeki, "eta ez ahaztu inoiz elikatzen zaituen basoa." Gero mjegunean desagertu zen.',
            georgian: '"დათესეთ ესენი," დაიგრიალა მან რბილად, "და არასოდეს დაივიწყოთ ტყე, რომელიც გაჭმევთ." შემდეგ ის ნისლში გაუჩინარდა.',
            english: '"Plant these," he rumbled softly, "and never forget the forest that feeds you." Then he vanished into the mist.'
          }
        }
      ]
    },
    {
      id: 2,
      category: 'basque',
      num: {
        basque: 'III. Ipuina',
        georgian: 'ზღაპარი III',
        english: 'Tale III'
      },
      title: {
        basque: 'Ilargiaren Negar Malkoak',
        georgian: 'მთვარის ცრემლები',
        english: "The Moon's Teardrops"
      },
      bg: 'assets/images/backgrounds/background_1.svg',
      ending: {
        basque: '"Munduko lore bakoitza Ilargiaren maitasun tanta gisa hasi zen."',
        georgian: '"სამყაროში ყოველი ყვავილი მთვარის სიყვარულის წვეთით დაიწყო."',
        english: '"Every flower in the world began as a drop of the Moon\'s love."'
      },
      beats: [
        {
          img: null,
          text: {
            basque: 'Gauero, Ilargiak azpiko mundu loari begiratzen zion eta izugarri bakarti sentitzen zen.',
            georgian: 'ყოველ ღამით მთვარე დაჰყურებდა მძინარე სამყაროს და თავს საშინლად, საშინლად მარტოსულად გრძნობდა.',
            english: 'Every night, the Moon looked down at the sleeping world below and felt terribly, terribly lonely.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Haurrak barre egiten eta ohe beroetan loak hartzen ikusten zituen — eta zilarrezko malko bakarra erori zituen masailean behera.',
            georgian: 'ის უყურებდა, როგორ იცინოდნენ და იძინებდნენ თბილ ლოგინებში ბავშვები — და ლოყაზე ერთი ვერცხლისფერი ცრემლი ჩამოუგორდა.',
            english: 'She watched the children laugh and fall asleep in warm beds — and a single silver tear rolled down her cheek.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Malkoa zeru ilunean zehar erori eta erori zen, lurrerantz erortzen zen heinean euri-tanta distiratsu bihurtuz.',
            georgian: 'ცრემლი ეცემოდა და ეცემოდა ბნელ ცაში და დედამიწისკენ დაშვებისას კაშკაშა წვიმის წვეთად იქცა.',
            english: 'The tear fell and fell through the dark sky, turning into a shining raindrop as it tumbled toward the earth.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Lurra ukitu zuenean, lore txiki batek begiak ireki zituen lehen aldiz eta zerura begiratu zuen.',
            georgian: 'როდესაც ის მიწას შეეხო, პატარა ყვავილმა პირველად გაახილა თვალები და ცას ახედა.',
            english: 'When it touched the ground, a little flower opened its eyes for the very first time and looked up at the sky.'
          }
        },
        {
          img: null,
          text: {
            basque: '"Nor zara zu?" galdetu zuen loreak. "Ilargiaren maitasun zati bat naiz," esan zuen euri-tantak hymen batekin.',
            georgian: 'ვინ ხარ შენ? ჰკითხა ყვავილმა. მე მთვარის სიყვარულის ნაწილი ვარ, უპასუხა წვიმის წვეთმა ღიმილით.',
            english: '"Who are you?" asked the flower. "I am a piece of the Moon\'s love," said the raindrop with a smile.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Geroztik gauero, Ilargiak pozik zegoen malko txiki bat egiten zuen negar — eta goizero lore berri bat loratzen zen.',
            georgian: 'ამის შემდეგ ყოველ ღამით მთვარე ერთ პატარა ბედნიერ ცრემლს ღვრიდა — და ყოველ დილით ახალი ყვავილი იშლებოდა.',
            english: 'Every night after that, the Moon cried one small happy tear — and every morning, a new flower bloomed.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Eta horregatik dago mundua lorez beteta, eta horregatik begiratzen digu Ilargiak hain emeki.',
            georgian: 'და აი, ჩემო ძვირფასო ბავშვო, ამიტომაა სამყარო ყვავილებით სავსე — და ამიტომ შემოგვყურებს მთვარე ასე რბილად.',
            english: 'And that, dear child, is why the world is so full of flowers — and why the Moon always looks so softly at us.'
          }
        }
      ]
    },
    {
      id: 3,
      category: 'georgian',
      num: {
        basque: 'IV. Ipuina',
        georgian: 'ზღაპარი IV',
        english: 'Tale IV'
      },
      title: {
        basque: 'Oreina eta Eguzkia',
        georgian: 'ირემი და მზე',
        english: 'The Deer and the Sun'
      },
      bg: 'assets/images/deer/1.svg',
      ending: {
        basque: '"Benetako laguntasuna ekaitz batek ere itzal ezin dezakeen argia da."',
        georgian: '"ნამდვილი მეგობრობა არის შუქი, რომელსაც ვერანაირი ქარიშხალი ვერ ჩააქრობს."',
        english: '"True friendship is a light that no storm can ever dim."'
      },
      beats: [
        {
          img: 'assets/images/backgrounds/forest_1.svg',
          text: {
            basque: 'Kaukasoko baso sakonetan, adar urreztatuak zituen orein dotore batek goizero ikusten zuen eguzkia ateratzen.',
            georgian: 'კავკასიის ღრმა ტყეებში, დიდებული ირემი ოქროს რქებით ყოველ დილით უყურებდა მზის ამოსვლას.',
            english: 'In the deep forests of the Caucasus, a majestic Deer with golden antlers watched the sun rise every morning.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_2.svg',
          text: {
            basque: 'Eguzkiak oreina maite zuen eta izpi bereziki beroak bidaltzen zituen oreinak atsedena hartzen zuen soilgunera.',
            georgian: 'მზეს ძალიან უყვარდა ირემი და განსაკუთრებით თბილ სხივებს ჰფენდა იმ მინდორს, სადაც ირემი ისვენებდა.',
            english: 'The Sun loved the Deer and would shine extra warm rays upon the glade where the Deer rested.'
          }
        },
        {
          img: 'assets/images/deer/2.svg',
          text: {
            basque: 'Egun batean, ekaitz-hodei ilunek Eguzkia ezkutatu zuten, basoa hotz eta ilun utziz.',
            georgian: 'ერთ დღეს, ბნელმა საავდრო ღრუბლებმა დაფარეს მზე და ტყე ცივი და ბნელი დატოვეს.',
            english: 'One day, dark storm clouds hid the Sun, leaving the forest cold and dark.'
          }
        },
        {
          img: 'assets/images/deer/3.svg',
          text: {
            basque: 'Oreina gailurrik gorenera igo eta dei egin zuen, bere adar urrezkoak argituz Eguzkia bueltan gidatzeko.',
            georgian: 'ირემი ყველაზე მაღალ მწვერვალზე ავიდა და დაუძახა, მისი ოქროს რქები ანათებდა, რათა მზისთვის გზა ეჩვენებინა.',
            english: 'The Deer climbed the highest peak and called out, his golden antlers glowing to guide the Sun back.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_4.svg',
          text: {
            basque: 'Argia ikusita, Eguzkiak hodeiak zeharkatu zituen eta lurra berotu zuen berriro.',
            georgian: 'შუქის დანახვაზე მზემ ღრუბლები გაარღვია და დედამიწა კვლავ გაათბო.',
            english: 'Seeing the light, the Sun broke through the clouds and warmed the land once more.'
          }
        }
      ]
    },
    {
      id: 4,
      category: 'georgian',
      num: {
        basque: 'V. Ipuina',
        georgian: 'ზღაპარი V',
        english: 'Tale V'
      },
      title: {
        basque: 'Urrezko Brossulia',
        georgian: 'ოქროს ბროწეული',
        english: 'The Golden Pomegranate'
      },
      bg: 'assets/images/backgrounds/background_1.svg',
      ending: {
        basque: '"Eskuzabaltasuna fruiturik gozoena da."',
        georgian: '"გულუხვობა ყველაზე ტკბილი ხილია."',
        english: '"Generosity is the sweetest fruit of all."'
      },
      beats: [
        {
          img: 'assets/images/golden pomegranate/goldengranate1.svg',
          text: {
            basque: 'Ezkutuko lorategi batean, zuhaitz berezi bat hazten zen, Urrezko Brossuli bakarra ematen zuena.',
            georgian: 'დამალულ ბაღში იზრდებოდა გამორჩეული ხე, რომელზეც მხოლოდ ერთი ოქროს ბროწეული ასხია.',
            english: 'In a hidden garden, there grew a singular tree that bore a single Golden Pomegranate.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Lorezain zahar batek zaintzen zuen, granada heldu eta nahi bat emango zuen gauaren zain.',
            georgian: 'მოხუცი მებაღე უვლიდა მას და ელოდა ღამეს, როდესაც ბროწეული დამწიფდებოდა და სურვილს შეასრულებდა.',
            english: 'An old gardener cared for it, waiting for the night the pomegranate would ripen and grant a wish.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_1.svg',
          text: {
            basque: 'Bidaiari gazte bat iritsi zen, lassatuta eta goseak, etxerik gabe.',
            georgian: 'ახალგაზრდა მოგზაური მოვიდა, დაღლილი და მშიერი, რომელსაც სახლი არ გააჩნდა.',
            english: 'A young traveler arrived, tired and hungry, with no home to call their own.'
          }
        },
        {
          img: 'assets/images/golden pomegranate/goldengranate2.svg',
          text: {
            basque: 'Lorezainak Urrezko Brossulia kendu eta bidaiariarekin partekatu zuen.',
            georgian: 'მებაღემ მოწყვიტა ოქროს ბროწეული და მოგზაურს გაუყო.',
            english: 'The gardener plucked the Golden Pomegranate and shared it with the traveler.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_2.svg',
          text: {
            basque: 'Jaten zuten bitartean, haziak benetako urre bihurtu ziren, lorategiari oparotasuna eta berotasuna emanez.',
            georgian: 'ჭამისას თესლები ნამდვილ ოქროდ იქცა, რამაც ბაღს კეთილდღეობა და სითბო მოუტანა.',
            english: 'As they ate, the seeds turned into real gold, bringing prosperity and warmth to the garden.'
          }
        }
      ]
    },
    {
      id: 5,
      category: 'georgian',
      num: {
        basque: 'VI. Ipuina',
        georgian: 'ზღაპარი VI',
        english: 'Tale VI'
      },
      title: {
        basque: 'Tsikarilaren Izarra',
        georgian: 'ციკარილას ვარსკვლავი',
        english: 'The Tsikarila Star'
      },
      bg: 'assets/images/backgrounds/forest_2.svg',
      ending: {
        basque: '"Izarrik txikienak ere etxera gida gaitzake."',
        georgian: '"ყველაზე პატარა ვარსკვლავსაც კი შეუძლია სახლამდე გზა გაგვინათოს."',
        english: '"Even the smallest star can guide us home."'
      },
      beats: [
        {
          img: 'assets/images/backgrounds/forest_2.svg',
          text: {
            basque: 'Tsikarila Georgiako mendi berdeetan bizi zen behia orban dun berezi bat zen.',
            georgian: 'ციკარილა იყო ჯადოსნური აჭრელებული ძროხა, რომელიც საქართველო მწვანე მთებში ცხოვრობდა.',
            english: 'Tsikarila was a magical spotted cow who lived high in the green mountains of Georgia.'
          }
        },
        {
          img: 'assets/images/brossuli/1.svg',
          text: {
            basque: 'Zilarrezko izar txiki bat zuen otsapean, zoriontsu zegoen bakoitzean distira egiten zuena.',
            georgian: 'მას შუბლზე პატარა ვერცხლისფერი ვარსკვლავი ჰქონდა, რომელიც ყოველთვის ციმციმებდა, როცა ის ბედნიერი იყო.',
            english: 'She had a tiny silver star on her forehead that sparkled whenever she was happy.'
          }
        },
        {
          img: 'assets/images/brossuli/2.svg',
          text: {
            basque: 'Galdutako ardiak herrira itzultzen laguntzen zituen izarren pean.',
            georgian: 'მას დაკარგული ცხვრები სოფელში მიჰყავდა ვარსკვლავებით მოჭედილი ცის ქვეშ.',
            english: 'She guided the lost sheep back to the village under the starry sky.'
          }
        },
        {
          img: null,
          text: {
            basque: 'Gau batean, mjegun lodia sartu zen, bidea ikustea ezinezkoa eginez.',
            georgian: 'ერთ ღამეს სქელი ნისლი ჩამოწვა და გზის დანახვა შეუძლებელი გახდა.',
            english: 'One night, a dense fog rolled in, making it impossible to see the path.'
          }
        },
        {
          img: 'assets/images/backgrounds/forest_1.svg',
          text: {
            basque: 'Tsikarilak marru leun bat egin zuen, eta bere otsapeko izarrak itsasargi txiki bat bezala distiratu zuen, denak etxera gidatuz.',
            georgian: 'ციკარილამ რბილად დაიბღავლა და მისმა შუბლის ვარსკვლავმა პატარა შუქურასავით გაანათა, რითაც ყველას გზა უჩვენა სახლისკენ.',
            english: 'Tsikarila let out a soft moo, and her forehead star shone like a small lighthouse, guiding everyone home.'
          }
        }
      ]
    }
  ];

  // ---- STATE ----
  let currentTale = null;
  let menuOpen = false;
  let menuLocked = false;
  let currentLang = localStorage.getItem('lang') || 'english';

  // ---- DOM ELEMENTS ----
  const canvas = document.getElementById('starsCanvas');
  const ctx = canvas.getContext('2d');
  const welcomeScreen = document.getElementById('welcome-screen');
  const taleReader = document.getElementById('tale-reader');
  const menuToggle = document.getElementById('menu-toggle');
  const menuPanel = document.getElementById('menu-panel');
  const backToTop = document.getElementById('back-to-top');
  const fireflyEl = document.getElementById('firefly-container');
  const audio = document.getElementById('bg-audio');
  const audioToggle = document.getElementById('audio-toggle');
  const iconOff = document.getElementById('audio-icon-off');
  const iconOn = document.getElementById('audio-icon-on');
  const bookMenu = document.getElementById('book-menu');
  const themeToggle = document.getElementById('theme-toggle');
  const themeIconSun = document.getElementById('theme-icon-sun');
  const themeIconMoon = document.getElementById('theme-icon-moon');
  const langToggle = document.getElementById('lang-toggle');
  const langDropdown = document.getElementById('lang-dropdown');

  // ---- STARFIELD ENGINE ----
  let stars = [];
  const STAR_COUNT = 180;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    generateStars();
  }

  function generateStars() {
    stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4,
      a: Math.random(),
      s: Math.random() * 0.012 + 0.004
    }));
  }

  // Optimized: Draw stars grouped by rounded opacity steps to minimize state/path changes
  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const opacityGroups = {};

    stars.forEach(s => {
      s.a += s.s;
      if (s.a <= 0 || s.a >= 1) {
        s.s *= -1;
      }
      s.a = Math.max(0, Math.min(1, s.a));

      // Group by rounded opacity (0.0 to 1.0 in steps of 0.1)
      const opKey = Math.round(s.a * 10) / 10;
      if (!opacityGroups[opKey]) {
        opacityGroups[opKey] = [];
      }
      opacityGroups[opKey].push(s);
    });

    for (const [opacity, group] of Object.entries(opacityGroups)) {
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.beginPath();
      group.forEach(s => {
        ctx.moveTo(s.x + s.r, s.y);
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      });
      ctx.fill();
    }

    requestAnimationFrame(drawStars);
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();
  drawStars();

  // ---- RAINDROP ENGINE (for Tale II: Ilargiaren Negar Malkoak) ----
  const rainCanvas = document.getElementById('rainCanvas');
  const rainCtx = rainCanvas ? rainCanvas.getContext('2d') : null;
  let rainActive = false;
  let rainLoopId = null;
  let raindrops = [];
  let rainSplashes = [];

  function resizeRainCanvas() {
    if (!rainCanvas) return;
    rainCanvas.width = window.innerWidth;
    rainCanvas.height = window.innerHeight;
  }

  function generateRaindrops() {
    raindrops = [];
    const count = 55;
    for (let i = 0; i < count; i++) {
      raindrops.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        speed: 9 + Math.random() * 8,
        length: 14 + Math.random() * 14,
        width: 1.2 + Math.random() * 1.2,
        opacity: 0.35 + Math.random() * 0.5,
        splashY: window.innerHeight - 15 - Math.random() * 30
      });
    }
  }

  function triggerSplash(x, y) {
    // 1. Expanding ripple ring on the ground
    rainSplashes.push({
      type: 'ripple',
      x: x,
      y: y,
      r: 2,
      maxR: 12 + Math.random() * 8,
      opacity: 0.8,
      decay: 0.05
    });

    // 2. Tiny popping droplets bouncing upwards & outwards
    const particleCount = 3 + Math.floor(Math.random() * 2);
    for (let i = 0; i < particleCount; i++) {
      const angle = -Math.PI * 0.2 - Math.random() * Math.PI * 0.6;
      const speed = 1.5 + Math.random() * 3;
      rainSplashes.push({
        type: 'pop',
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1 + Math.random() * 1.8,
        opacity: 0.9,
        decay: 0.06 + Math.random() * 0.04
      });
    }
  }

  function updateAndDrawRain() {
    if (!rainActive || !rainCtx) return;
    const W = rainCanvas.width;
    const H = rainCanvas.height;

    rainCtx.clearRect(0, 0, W, H);

    const isDayMode = document.documentElement.classList.contains('day-mode');
    const dropColor = isDayMode ? '204, 160, 100' : '200, 230, 255';

    // 1. Update and draw falling raindrops
    raindrops.forEach(drop => {
      drop.y += drop.speed;

      if (drop.y >= drop.splashY) {
        triggerSplash(drop.x, drop.splashY);
        drop.y = -20 - Math.random() * 30;
        drop.x = Math.random() * W;
        drop.splashY = H - 15 - Math.random() * 30;
      }

      rainCtx.strokeStyle = `rgba(${dropColor}, ${drop.opacity})`;
      rainCtx.lineWidth = drop.width;
      rainCtx.lineCap = 'round';
      rainCtx.beginPath();
      rainCtx.moveTo(drop.x, drop.y);
      rainCtx.lineTo(drop.x, drop.y - drop.length);
      rainCtx.stroke();
    });

    // 2. Update and draw splashes & ripples (ground pops)
    for (let i = rainSplashes.length - 1; i >= 0; i--) {
      const s = rainSplashes[i];
      if (s.type === 'ripple') {
        s.r += 0.8;
        s.opacity -= s.decay;
        if (s.opacity <= 0 || s.r >= s.maxR) {
          rainSplashes.splice(i, 1);
          continue;
        }

        rainCtx.save();
        rainCtx.strokeStyle = `rgba(${dropColor}, ${s.opacity})`;
        rainCtx.lineWidth = 1.2;
        rainCtx.beginPath();
        rainCtx.ellipse(s.x, s.y, s.r, s.r * 0.35, 0, 0, Math.PI * 2);
        rainCtx.stroke();
        rainCtx.restore();
      } else if (s.type === 'pop') {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.25;
        s.opacity -= s.decay;
        if (s.opacity <= 0) {
          rainSplashes.splice(i, 1);
          continue;
        }

        rainCtx.fillStyle = `rgba(${dropColor}, ${s.opacity})`;
        rainCtx.beginPath();
        rainCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        rainCtx.fill();
      }
    }

    rainLoopId = requestAnimationFrame(updateAndDrawRain);
  }

  function startRainEffect() {
    if (!rainCanvas) return;
    rainActive = true;
    rainCanvas.classList.remove('hidden');
    resizeRainCanvas();
    generateRaindrops();
    rainSplashes = [];
    window.addEventListener('resize', resizeRainCanvas, { passive: true });
    cancelAnimationFrame(rainLoopId);
    rainLoopId = requestAnimationFrame(updateAndDrawRain);
  }

  function stopRainEffect() {
    rainActive = false;
    if (rainCanvas) {
      rainCanvas.classList.add('hidden');
    }
    window.removeEventListener('resize', resizeRainCanvas);
    cancelAnimationFrame(rainLoopId);
  }

  // ---- AUDIO CONTROLLER ----
  let audioPlaying = false;
  audio.volume = 0.15;

  audioToggle.addEventListener('click', () => {
    audioPlaying = !audioPlaying;
    if (audioPlaying) {
      audio.play().catch(() => {
        // Handle browser autoplay restriction gracefully
        audioPlaying = false;
        iconOff.style.display = '';
        iconOn.style.display = 'none';
      });
      iconOff.style.display = 'none';
      iconOn.style.display = '';
    } else {
      audio.pause();
      iconOff.style.display = '';
      iconOn.style.display = 'none';
    }
  });

  function updateAudioSourceForTale(idx) {
    const isAudio2 = (idx === 0 || idx === 2 || idx === 5);
    const targetSrc = isAudio2 ? 'assets/audio/audio2.mp3' : 'assets/audio/audio.mp3';
    const currentSrc = audio.getAttribute('src') || '';
    if (!currentSrc.endsWith(targetSrc)) {
      const wasPlaying = audioPlaying;
      audio.src = targetSrc;
      audio.setAttribute('src', targetSrc);
      audio.load();
      if (wasPlaying) {
        audio.play().catch(() => {
          audioPlaying = false;
          iconOff.style.display = '';
          iconOn.style.display = 'none';
        });
      }
    }
  }

  // ---- VOICEOVER CONTROLLER ----
  const voiceoverToggle = document.getElementById('voiceover-toggle');
  const voiceoverAudio = document.getElementById('voiceover-audio');
  let voiceoverEnabled = localStorage.getItem('voiceover_enabled') === 'true';
  let voiceoverObserver = null;
  let playedVoiceovers = new Set();

  function initVoiceoverUI() {
    if (voiceoverToggle) {
      voiceoverToggle.classList.toggle('active', voiceoverEnabled);
    }
  }

  function playVoiceover(src) {
    if (!voiceoverEnabled || !voiceoverAudio) return;
    const currentSrc = voiceoverAudio.getAttribute('src') || '';
    if (currentSrc.endsWith(src) && !voiceoverAudio.paused) {
      return;
    }
    voiceoverAudio.pause();
    voiceoverAudio.src = src;
    voiceoverAudio.setAttribute('src', src);
    voiceoverAudio.load();
    voiceoverAudio.play().catch(() => {
      // Handle browser autoplay restriction gracefully
    });
  }

  function setupVoiceoverObserver() {
    if (voiceoverObserver) {
      voiceoverObserver.disconnect();
      voiceoverObserver = null;
    }
    playedVoiceovers.clear();

    const isSupportedLang = (currentLang === 'english' || currentLang === 'basque');
    if (currentTale !== 0 || !isSupportedLang || !voiceoverEnabled) {
      if (voiceoverAudio) {
        voiceoverAudio.pause();
      }
      return;
    }

    voiceoverObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && voiceoverEnabled && currentTale === 0) {
          const target = entry.target;
          const voSrc = target.dataset.voiceover;
          if (voSrc && !playedVoiceovers.has(voSrc)) {
            playedVoiceovers.add(voSrc);
            playVoiceover(voSrc);
          }
        }
      });
    }, { threshold: 0.35 });

    const titleFile = currentLang === 'english' ? 'assets/audio/title.wav' : 'assets/audio/basque/eus1.wav';
    const header = document.querySelector('.tale-header');
    if (header) {
      header.dataset.voiceover = titleFile;
      voiceoverObserver.observe(header);
    }

    const beats = document.querySelectorAll('.beat-section');
    const englishVoiceoverFiles = [
      'assets/audio/voiceoverenglish1.wav',
      'assets/audio/voiceoverenglish2.wav',
      'assets/audio/voiceoverenglish3.wav',
      'assets/audio/voiceoverenglish4.wav',
      'assets/audio/voiceoverenglish5.wav',
      'assets/audio/voiceoverenglish6.wav',
      'assets/audio/voiceoverenglish7.wav',
      'assets/audio/voiceoverenglish8.wav'
    ];
    const basqueVoiceoverFiles = [
      'assets/audio/basque/eus2.wav',
      'assets/audio/basque/eus3.wav',
      'assets/audio/basque/eus4.wav',
      'assets/audio/basque/eus5.wav',
      'assets/audio/basque/eus6.wav',
      'assets/audio/basque/eus7.wav',
      'assets/audio/basque/eus8.wav',
      'assets/audio/basque/eus9.wav'
    ];

    const voiceoverFiles = currentLang === 'english' ? englishVoiceoverFiles : basqueVoiceoverFiles;

    beats.forEach((beat, i) => {
      if (voiceoverFiles[i]) {
        beat.dataset.voiceover = voiceoverFiles[i];
        voiceoverObserver.observe(beat);
      }
    });

    if (currentLang === 'english') {
      const endBlock = document.querySelector('.tale-end');
      if (endBlock) {
        endBlock.dataset.voiceover = 'assets/audio/voiceoverenglish9.wav';
        voiceoverObserver.observe(endBlock);
      }
    }
  }

  if (voiceoverToggle) {
    voiceoverToggle.addEventListener('click', () => {
      voiceoverEnabled = !voiceoverEnabled;
      localStorage.setItem('voiceover_enabled', voiceoverEnabled);
      initVoiceoverUI();

      if (!voiceoverEnabled) {
        if (voiceoverAudio) voiceoverAudio.pause();
        if (voiceoverObserver) voiceoverObserver.disconnect();
      } else {
        setupVoiceoverObserver();
      }
    });
  }
  initVoiceoverUI();

  // ---- THEME CONTROLLER ----
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'night';
    if (savedTheme === 'day') {
      document.documentElement.classList.add('day-mode');
      themeIconSun.style.display = 'none';
      themeIconMoon.style.display = '';
    } else {
      document.documentElement.classList.remove('day-mode');
      themeIconSun.style.display = '';
      themeIconMoon.style.display = 'none';
    }
  }

  themeToggle.addEventListener('click', () => {
    const isDay = document.documentElement.classList.toggle('day-mode');
    if (isDay) {
      localStorage.setItem('theme', 'day');
      themeIconSun.style.display = 'none';
      themeIconMoon.style.display = '';
    } else {
      localStorage.setItem('theme', 'night');
      themeIconSun.style.display = '';
      themeIconMoon.style.display = 'none';
    }
  });

  initTheme();

  // ---- SIDE TALES MENU & SUBMENUS ----
  const secBtnBasque = document.getElementById('sec-btn-basque');
  const secBtnGeorgian = document.getElementById('sec-btn-georgian');
  const submenuBasque = document.getElementById('submenu-basque');
  const submenuGeorgian = document.getElementById('submenu-georgian');

  function openSubmenu(type) {
    if (type === 'basque') {
      submenuBasque.classList.add('open');
      secBtnBasque.classList.add('active');
      submenuGeorgian.classList.remove('open');
      secBtnGeorgian.classList.remove('active');
    } else {
      submenuGeorgian.classList.add('open');
      secBtnGeorgian.classList.add('active');
      submenuBasque.classList.remove('open');
      secBtnBasque.classList.remove('active');
    }
  }

  function closeAllSubmenus() {
    submenuBasque.classList.remove('open');
    submenuGeorgian.classList.remove('open');
    secBtnBasque.classList.remove('active');
    secBtnGeorgian.classList.remove('active');
  }

  secBtnBasque.addEventListener('mouseenter', () => openSubmenu('basque'));
  secBtnGeorgian.addEventListener('mouseenter', () => openSubmenu('georgian'));

  secBtnBasque.addEventListener('click', (e) => {
    e.stopPropagation();
    if (submenuBasque.classList.contains('open')) {
      closeAllSubmenus();
    } else {
      openSubmenu('basque');
    }
  });

  secBtnGeorgian.addEventListener('click', (e) => {
    e.stopPropagation();
    if (submenuGeorgian.classList.contains('open')) {
      closeAllSubmenus();
    } else {
      openSubmenu('georgian');
    }
  });

  // Toggle click behavior of main menu button (for mobile and accessibility)
  menuToggle.addEventListener('click', (e) => {
    if (menuLocked) return;
    e.stopPropagation();
    menuOpen = !menuOpen;
    menuPanel.classList.toggle('open', menuOpen);
    if (!menuOpen) {
      closeAllSubmenus();
    }
  });

  // Open on hover (mouse entering bookMenu area)
  let menuCloseTimeout = null;
  bookMenu.addEventListener('mouseenter', () => {
    if (menuLocked) return;
    if (menuCloseTimeout) {
      clearTimeout(menuCloseTimeout);
      menuCloseTimeout = null;
    }
    menuOpen = true;
    menuPanel.classList.add('open');
  });

  // Close when mouse leaves bookMenu area (with 300ms hover-tunnel delay)
  bookMenu.addEventListener('mouseleave', () => {
    if (menuLocked) return;
    if (menuCloseTimeout) {
      clearTimeout(menuCloseTimeout);
    }
    menuCloseTimeout = setTimeout(() => {
      menuOpen = false;
      menuPanel.classList.remove('open');
      closeAllSubmenus();
      menuCloseTimeout = null;
    }, 300);
  });

  document.addEventListener('click', e => {
    if (!bookMenu.contains(e.target)) {
      menuOpen = false;
      menuPanel.classList.remove('open');
      closeAllSubmenus();
    }
  });

  // ---- TALE SELECTION ----
  document.querySelectorAll('.tale-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      loadTale(parseInt(btn.dataset.tale, 10));
      menuOpen = false;
      menuPanel.classList.remove('open');
      closeAllSubmenus();
    });
  });

  // ---- OBSERVER (Scroll trigger animation) ----
  let scrollObserver = null;

  function setupObserver() {
    if (scrollObserver) {
      scrollObserver.disconnect();
    }

    scrollObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          scrollObserver.unobserve(e.target);
        }
      });
    }, { rootMargin: '-8% 0px' });

    document.querySelectorAll('.beat-section').forEach(s => scrollObserver.observe(s));
  }

  function lockMenu(locked) {
    // Menu is never locked, keeping it always available when scrolling down
    menuLocked = false;
    menuToggle.classList.remove('locked');
  }

  // ---- LOAD TALE ----
  function loadTale(idx) {
    currentTale = idx;
    const tale = TALES[idx];

    updateAudioSourceForTale(idx);

    if (idx === 2) {
      startRainEffect();
    } else {
      stopRainEffect();
    }

    document.querySelectorAll('.tale-btn').forEach((b, i) => b.classList.toggle('active', i === idx));

    // Hide welcome screen via class to support smooth CSS animation state
    welcomeScreen.classList.add('hidden');
    taleReader.classList.add('active');
    taleReader.innerHTML = '';
    lockMenu(false); // Do not lock menu
    window.scrollTo({ top: 0, behavior: 'instant' });
    backToTop.classList.remove('visible');

    // Header Element
    const h = document.createElement('div');
    h.className = 'tale-header';
    if (tale.bg) {
      h.style.backgroundImage = `linear-gradient(var(--welcome-blend-start), var(--welcome-blend-end)), url('${tale.bg}')`;
      h.style.backgroundSize = 'cover';
      h.style.backgroundPosition = 'center center';
      h.style.backgroundRepeat = 'no-repeat';
    }

    const activeNum = tale.num[currentLang] || tale.num.english;
    const activeTitle = tale.title[currentLang] || tale.title.english;
    let activeSub = '';
    if (currentLang === 'english') {
      activeSub = tale.title[tale.category] || '';
    } else {
      activeSub = tale.title.english || '';
    }

    h.innerHTML = `
      <p class="tale-header-num">${activeNum}</p>
      <h2 class="tale-header-title">${activeTitle}</h2>
      <p class="tale-header-sub">${activeSub}</p>
    `;
    taleReader.appendChild(h);

    // Beats Elements
    tale.beats.forEach(beat => {
      const s = document.createElement('section');
      s.className = 'beat-section';
      const textVal = beat.text[currentLang] || beat.text.english;
      if (beat.img) {
        s.innerHTML = `
          <div class="beat-illustration">
            <img src="${beat.img}" alt="Illustration" loading="lazy">
          </div>
          <div class="beat-text">
            <p>${textVal}</p>
          </div>
        `;
      } else {
        s.innerHTML = `
          <div class="beat-text">
            <p>${textVal}</p>
          </div>
        `;
      }
      taleReader.appendChild(s);
    });

    // Ending with clickable rating stars
    const activeEnding = tale.ending[currentLang] || tale.ending.english;
    const end = document.createElement('div');
    end.className = 'tale-end';
    
    // Localized star labels
    const t = TRANSLATIONS[currentLang];
    end.innerHTML = `
      <div class="tale-end-stars">
        <span class="tale-end-star" role="button" aria-label="${t.rateStar1}" data-star="0">★</span>
        <span class="tale-end-star" role="button" aria-label="${t.rateStar2}" data-star="1">★</span>
        <span class="tale-end-star" role="button" aria-label="${t.rateStar3}" data-star="2">★</span>
        <span class="tale-end-star" role="button" aria-label="${t.rateStar4}" data-star="3">★</span>
        <span class="tale-end-star" role="button" aria-label="${t.rateStar5}" data-star="4">★</span>
      </div>
      <p class="tale-end-text">${activeEnding}</p>
    `;
    taleReader.appendChild(end);

    // Star click interaction logic
    end.querySelectorAll('.tale-end-star').forEach(star => {
      star.addEventListener('click', () => {
        const val = parseInt(star.dataset.star, 10);
        end.querySelectorAll('.tale-end-star').forEach((s, i) => {
          s.classList.toggle('lit', i <= val);
        });
      });
    });

    setupObserver();
    setupVoiceoverObserver();
  }

  // ---- BACK TO TOP ----
  backToTop.addEventListener('click', () => {
    taleReader.classList.remove('active');
    taleReader.innerHTML = '';
    welcomeScreen.classList.remove('hidden');
    backToTop.classList.remove('visible');
    lockMenu(false);
    currentTale = null;
    document.querySelectorAll('.tale-btn').forEach(b => b.classList.remove('active'));
    window.scrollTo({ top: 0, behavior: 'instant' });
    updateAudioSourceForTale(null);
    stopRainEffect();
    if (voiceoverAudio) voiceoverAudio.pause();
    if (voiceoverObserver) voiceoverObserver.disconnect();
  });

  // ---- FIREFLY CONTROLLER: spins while scrolling, wanders when idle ----
  let ffCurX = 0, ffCurY = 0, ffCurRot = 0;
  let lastScrollY = window.scrollY;
  let idleTimer = 0;
  let lastFrameTime = 0;

  let wanderAngle = Math.random() * Math.PI * 2;
  let wanderX = window.innerWidth * 0.5;
  let wanderY = window.innerHeight * 0.5;
  let scrollSpeed = 0;       // current scroll velocity (decays over time)

  // Spiral pattern variables (randomized on scroll triggers)
  let spiralDirection = 1;      // 1 or -1 for clockwise or counter-clockwise
  let spiralMaxRadius = 150;    // maximum radius of the widening spiral
  let spiralExpansionRate = 1;  // rate of radius growth
  let spiralVerticalRange = 100;// how far up/down it travels
  let spiralVerticalFreq = 0.5; // frequency of up/down wave
  let spiralProgress = 0;       // accumulates scroll progress
  let spiralBlend = 0;          // smoothly interpolates between wandering and spiraling

  function randomizeSpiralPattern() {
    spiralDirection = Math.random() < 0.5 ? 1 : -1;
    spiralMaxRadius = 120 + Math.random() * 160;     // 120px to 280px wide
    spiralExpansionRate = 0.6 + Math.random() * 1.4; // controls growth steepness
    spiralVerticalRange = 100 + Math.random() * 120; // 100px to 220px up/down travel
    spiralVerticalFreq = 0.4 + Math.random() * 0.8;  // frequency of vertical cycles
    spiralProgress = 0;
  }

  // Initialize first spiral pattern
  randomizeSpiralPattern();

  // Combined passive scroll listener for optimization
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    const d = currentScroll - lastScrollY;
    lastScrollY = currentScroll;

    // If transitioning from idle, randomize the spiral pattern!
    if (idleTimer > 0.3) {
      randomizeSpiralPattern();
    }
    idleTimer = 0;

    // Accumulate scroll into spin speed
    scrollSpeed += d * 0.08;

    // Check bottom boundary inside tales
    if (currentTale !== null) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = currentScroll >= maxScroll - 60;
      if (atBottom) {
        lockMenu(false);
        backToTop.classList.add('visible');
      }
    }
  }, { passive: true });

  // Update loop using high precision timestamp parameter
  function updateFirefly(timestamp) {
    if (!lastFrameTime) {
      lastFrameTime = timestamp;
    }
    const dt = (timestamp - lastFrameTime) / 1000;
    lastFrameTime = timestamp;

    idleTimer += dt;

    const W = window.innerWidth;
    const H = window.innerHeight;
    const t = timestamp * 0.001;

    // Decay scroll speed smoothly
    scrollSpeed *= 0.95;

    // Accumulate spiral progress based on scroll speed
    spiralProgress += Math.abs(scrollSpeed) * dt * 0.8;

    // Smoothly blend between wandering and spiraling
    if (idleTimer < 0.3) {
      spiralBlend += (1 - spiralBlend) * 0.1;
    } else {
      spiralBlend += (0 - spiralBlend) * 0.05;
    }

    // Base wander position (random walk when idle)
    if (idleTimer > 0.3) {
      wanderAngle += ((Math.random() - 0.5) * 2.5) * dt;
      const speed = 70 * dt;
      wanderX += Math.cos(wanderAngle) * speed;
      wanderY += Math.sin(wanderAngle) * speed;

      const margin = 120;
      if (wanderX < margin || wanderX > W - margin) {
        wanderAngle = Math.PI - wanderAngle;
      }
      if (wanderY < margin || wanderY > H - margin) {
        wanderAngle = -wanderAngle;
      }
      wanderX = Math.max(margin, Math.min(W - margin, wanderX));
      wanderY = Math.max(margin, Math.min(H - margin, wanderY));
    }

    // --- SPIRAL MATHEMATICS ---
    // Angle increases with spiral progress
    const theta = spiralProgress * spiralDirection;

    // Radius starts at 0 (narrower) and expands up to max (wider) as progress accumulates
    const radius = Math.min(spiralMaxRadius, spiralProgress * spiralExpansionRate * 12);

    // X and Y offsets for the spiral:
    // math.cos/sin creates circular orbit; multiplying Y by 0.4 creates an isometric/flattened perspective
    const spiralX = Math.cos(theta) * radius;
    // Goes up and down: sin(theta) * radius * 0.4 is the circular component,
    // and sin(theta * freq) * verticalRange causes the up-and-down wave movement.
    const spiralY = Math.sin(theta) * radius * 0.4 + Math.sin(theta * spiralVerticalFreq) * spiralVerticalRange;

    // Target position combines wander center + blended spiral offset
    const targetX = wanderX - W / 2 + spiralX * spiralBlend;
    const targetY = wanderY - H / 2 + spiralY * spiralBlend;

    // Smooth linear interpolation (lerp)
    const lerpFactor = 0.05;
    ffCurX += (targetX - ffCurX) * lerpFactor;
    ffCurY += (targetY - ffCurY) * lerpFactor;

    // Rotation follows movement direction + spin
    const dx = targetX - ffCurX;
    const dy = targetY - ffCurY;
    let dirRot = 0;
    if (Math.hypot(dx, dy) > 1) {
      dirRot = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    }

    // Rotation incorporates the spiral spin
    const spinRot = theta * (180 / Math.PI) * 0.3 * spiralBlend;
    let targetRot = dirRot + spinRot;

    let rotDiff = targetRot - ffCurRot;
    while (rotDiff > 180) {
      rotDiff -= 360;
    }
    while (rotDiff < -180) {
      rotDiff += 360;
    }
    ffCurRot += rotDiff * 0.08;

    const wobble = Math.sin(t * 1.4) * 3;
    fireflyEl.style.transform = `translate(calc(-50% + ${ffCurX}px), calc(-50% + ${ffCurY}px)) rotate(${ffCurRot + wobble}deg)`;

    requestAnimationFrame(updateFirefly);
  }

  // ---- LANGUAGE SELECTOR CONTROLLER ----
  const TRANSLATIONS = {
    basque: {
      welcomeEyebrow: '✦ Ipurtargia ✦',
      welcomeTitle: 'Gaueko ipuinak',
      welcomeSub: 'Aukeratu ipuin bat eta jarraitu argiari...',
      scrollHint: '▾ korritu ▾',
      menuBasqueTitle: 'Euskal ipuinak',
      menuGeorgianTitle: 'Georgiar ipuinak',
      submenuBasqueLabel: '✦ Euskal Ipuinak',
      submenuGeorgianLabel: '✦ Georgiar Ipuinak',
      backToTop: 'Itzuli gora',
      rateStar1: 'Baloratu izar 1ekin',
      rateStar2: 'Baloratu 2 izarrekin',
      rateStar3: 'Baloratu 3 izarrekin',
      rateStar4: 'Baloratu 4 izarrekin',
      rateStar5: 'Baloratu 5 izarrekin',
      gameBackText: 'Atzera',
      scoreLabel: 'Puntuazioa',
      bestLabel: 'Hoberena',
      gameStartTitle: 'Ipurtargiaren Hegaldia',
      gameInstructions: 'Erabili gora eta behera geziak hegan egiteko eta zuhaitzak eta hodeiak saihesteko.',
      gameStartBtn: 'Hasi Jolasa',
      gameOverTitle: 'Joko Amaiera',
      gameOverScoreText: '{score} metro hegan egin dituzu!',
      gameRetryBtn: 'Hegan Egin Berriro',
      gameExitBtn: 'Itzuli Gunera'
    },
    georgian: {
      welcomeEyebrow: '✦ ციცინათელა ✦',
      welcomeTitle: 'ღამის ზღაპრები',
      welcomeSub: 'აირჩიეთ ზღაპარი და მიჰყევით სინათლეს...',
      scrollHint: '▾ ჩამოსქროლეთ ▾',
      menuBasqueTitle: 'ბასკური ზღაპრები',
      menuGeorgianTitle: 'ქართული ზღაპრები',
      submenuBasqueLabel: '✦ ბასკური ზღაპრები',
      submenuGeorgianLabel: '✦ ქართული ზღაპრები',
      backToTop: 'ზევით დაბრუნება',
      rateStar1: 'შეაფასეთ 1 ვარსკვლავით',
      rateStar2: 'შეაფასეთ 2 ვარსკვლავით',
      rateStar3: 'შეაფასეთ 3 ვარსკვლავით',
      rateStar4: 'შეაფასეთ 4 ვარსკვლავით',
      rateStar5: 'შეაფასეთ 5 ვარსკვლავით',
      gameBackText: 'უკან',
      scoreLabel: 'ქულა',
      bestLabel: 'რეკორდი',
      gameStartTitle: 'ციცინათელას ფრენა',
      gameInstructions: 'გამოიყენეთ ზედა და ქვედა ისრები, რათა აირიდოთ ხეები და ღრუბლები.',
      gameStartBtn: 'თამაშის დაწყება',
      gameOverTitle: 'თამაში დასრულდა',
      gameOverScoreText: 'თქვენ იფრინეთ {score} მეტრი!',
      gameRetryBtn: 'კვლავ ფრენა',
      gameExitBtn: 'საიტზე დაბრუნება'
    },
    english: {
      welcomeEyebrow: '✦ Ipurtargia ✦',
      welcomeTitle: 'Night tales',
      welcomeSub: 'Choose a tale and follow the light...',
      scrollHint: '▾ scroll ▾',
      menuBasqueTitle: 'Basque night tales',
      menuGeorgianTitle: 'Georgian night tales',
      submenuBasqueLabel: '✦ Basque Tales',
      submenuGeorgianLabel: '✦ Georgian Tales',
      backToTop: 'Back to top',
      rateStar1: 'Rate 1 star',
      rateStar2: 'Rate 2 stars',
      rateStar3: 'Rate 3 stars',
      rateStar4: 'Rate 4 stars',
      rateStar5: 'Rate 5 stars',
      gameBackText: 'Back',
      scoreLabel: 'Score',
      bestLabel: 'Best',
      gameStartTitle: 'Firefly Flight',
      gameInstructions: 'Use Up & Down arrows to fly and avoid trees & clouds.',
      gameStartBtn: 'Start Game',
      gameOverTitle: 'Game Over',
      gameOverScoreText: 'You flew {score} meters!',
      gameRetryBtn: 'Fly Again',
      gameExitBtn: 'Back to Site'
    }
  };

  function translateUI() {
    document.documentElement.setAttribute('lang', currentLang === 'basque' ? 'eu' : currentLang === 'georgian' ? 'ka' : 'en');
    
    const t = TRANSLATIONS[currentLang];
    
    // Update welcome screen
    const eyebrow = document.querySelector('#welcome-screen .welcome-eyebrow');
    if (eyebrow) eyebrow.innerText = t.welcomeEyebrow;
    
    const title = document.getElementById('welcome-title');
    if (title) title.innerText = t.welcomeTitle;
    
    const sub = document.querySelector('#welcome-screen .welcome-sub');
    if (sub) sub.innerText = t.welcomeSub;
    
    const hint = document.querySelector('#welcome-screen .scroll-hint');
    if (hint) hint.innerText = t.scrollHint;
    
    // Update Menu headers
    const secBasque = document.querySelector('#sec-btn-basque .section-title');
    if (secBasque) secBasque.innerText = t.menuBasqueTitle;
    
    const secGeorgian = document.querySelector('#sec-btn-georgian .section-title');
    if (secGeorgian) secGeorgian.innerText = t.menuGeorgianTitle;
    
    const labelBasque = document.querySelector('#submenu-basque .menu-label');
    if (labelBasque) labelBasque.innerText = t.submenuBasqueLabel;
    
    const labelGeorgian = document.querySelector('#submenu-georgian .menu-label');
    if (labelGeorgian) labelGeorgian.innerText = t.submenuGeorgianLabel;
    
    // Update back-to-top button
    const backBtnText = document.getElementById('back-to-top');
    if (backBtnText) {
      const svg = backBtnText.querySelector('svg');
      backBtnText.innerHTML = '';
      if (svg) backBtnText.appendChild(svg);
      backBtnText.appendChild(document.createTextNode(' ' + t.backToTop));
    }
    
    // Update tale selection buttons inside submenus
    document.querySelectorAll('.tale-btn').forEach(btn => {
      const idx = parseInt(btn.dataset.tale, 10);
      const tale = TALES[idx];
      if (tale) {
        const spanPrimary = btn.querySelector('.tale-btn-basque');
        const spanSecondary = btn.querySelector('.tale-btn-en');
        
        if (spanPrimary) {
          spanPrimary.innerText = tale.title[currentLang] || tale.title.english;
        }
        if (spanSecondary) {
          if (currentLang === 'english') {
            spanSecondary.innerText = tale.title[tale.category] || tale.title.english;
          } else {
            spanSecondary.innerText = tale.title.english;
          }
        }
      }
    });

    // Update active dropdown item highlight
    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.dataset.lang === currentLang);
    });

    // Translate game elements
    const gameBackText = document.getElementById('game-back-text');
    if (gameBackText) gameBackText.innerText = t.gameBackText;

    const gameScoreLabel = document.getElementById('game-score-label');
    if (gameScoreLabel) gameScoreLabel.innerText = t.scoreLabel + ':';

    const gameHighScoreLabel = document.getElementById('game-high-score-label');
    if (gameHighScoreLabel) gameHighScoreLabel.innerText = t.bestLabel + ':';

    const gameStartTitle = document.getElementById('game-start-title');
    if (gameStartTitle) gameStartTitle.innerText = t.gameStartTitle;

    const gameInstructions = document.getElementById('game-instructions');
    if (gameInstructions) gameInstructions.innerText = t.gameInstructions;

    const gameStartBtn = document.getElementById('game-start-btn');
    if (gameStartBtn) gameStartBtn.innerText = t.gameStartBtn;

    const gameOverTitle = document.getElementById('game-over-title');
    if (gameOverTitle) gameOverTitle.innerText = t.gameOverTitle;

    const gameRetryBtn = document.getElementById('game-retry-btn');
    if (gameRetryBtn) gameRetryBtn.innerText = t.gameRetryBtn;

    const gameExitBtn = document.getElementById('game-exit-btn');
    if (gameExitBtn) gameExitBtn.innerText = t.gameExitBtn;

    // Translate open tale reader content in-place without scrolling or resetting!
    if (currentTale !== null) {
      const tale = TALES[currentTale];
      
      const taleNum = document.querySelector('.tale-header-num');
      if (taleNum) taleNum.innerText = tale.num[currentLang] || tale.num.english;
      
      const taleTitle = document.querySelector('.tale-header-title');
      if (taleTitle) taleTitle.innerText = tale.title[currentLang] || tale.title.english;
      
      const taleSub = document.querySelector('.tale-header-sub');
      if (taleSub) {
        if (currentLang === 'english') {
          taleSub.innerText = tale.title[tale.category] || '';
        } else {
          taleSub.innerText = tale.title.english || '';
        }
      }
      
      const beatsList = document.querySelectorAll('.beat-section');
      beatsList.forEach((sec, i) => {
        if (tale.beats[i]) {
          const p = sec.querySelector('.beat-text p');
          if (p) {
            p.innerText = tale.beats[i].text[currentLang] || tale.beats[i].text.english;
          }
        }
      });
      
      const endText = document.querySelector('.tale-end-text');
      if (endText) endText.innerText = tale.ending[currentLang] || tale.ending.english;
      setupVoiceoverObserver();
    }
  }

  // Language Picker dropdown handlers
  langToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });

  document.querySelectorAll('.lang-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      currentLang = btn.dataset.lang;
      localStorage.setItem('lang', currentLang);
      translateUI();
      langDropdown.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (langDropdown && !langDropdown.contains(e.target) && e.target !== langToggle) {
      langDropdown.classList.remove('open');
    }
  });

  // ==========================================================================
  // MINIGAME CONTROLLER (Firefly Flight)
  // ==========================================================================
  let gameActive = false;
  let gamePlaying = false;
  let gameLoopId = null;
  let gameScore = 0;
  let gameHighScore = parseInt(localStorage.getItem('firefly_high_score') || '0', 10);
  
  const gameCanvas = document.getElementById('gameCanvas');
  const gameCtx = gameCanvas.getContext('2d');
  
  // Logical dimensions
  const GAME_HEIGHT = 600;
  let gameWidth = 800; // set dynamically based on aspect ratio
  
  // Player firefly in game
  const player = {
    x: 100,
    y: 300,
    radius: 18, // collision circle radius
    width: 60,  // image draw width
    height: 84, // image draw height
    velocity: 0,
    targetVelocity: 0,
    rotation: 0,
    trail: []
  };

  const gameFireflyImg = new Image();
  gameFireflyImg.src = 'assets/images/firefly/firefly.svg';

  let keys = {
    up: false,
    down: false
  };

  let obstacles = [];
  let collectibleStars = [];
  let gameParticles = [];
  let obstacleSpawnTimer = 0;
  let starSpawnTimer = 0;
  let gameSpeed = 5;
  let frameCount = 0;

  // Background stars for parallax inside minigame
  let gameBgStars = [];
  function generateGameBgStars() {
    gameBgStars = [];
    for (let i = 0; i < 40; i++) {
      gameBgStars.push({
        x: Math.random() * 1400,
        y: Math.random() * 500,
        size: 0.8 + Math.random() * 1.4,
        blinkSpeed: 0.03 + Math.random() * 0.05,
        phase: Math.random() * Math.PI
      });
    }
  }
  generateGameBgStars();

  function resizeGameCanvas() {
    if (!gameActive) return;
    gameCanvas.width = window.innerWidth;
    gameCanvas.height = window.innerHeight;
    
    // Scale horizontal game boundary according to aspect ratio
    gameWidth = GAME_HEIGHT * (window.innerWidth / window.innerHeight);
  }

  function handleGameKeyDown(e) {
    if (!gameActive) return;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      keys.up = true;
      e.preventDefault();
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      keys.down = true;
      e.preventDefault();
    }
    if (e.key === 'Escape') {
      exitMinigame();
    }
  }

  function handleGameKeyUp(e) {
    if (!gameActive) return;
    if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
      keys.up = false;
    }
    if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
      keys.down = false;
    }
  }

  // Click companion firefly to launch the game
  fireflyEl.addEventListener('click', (e) => {
    e.stopPropagation();
    initMinigame();
  });
  fireflyEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      initMinigame();
    }
  });

  // Touch/mouse visual buttons control
  const ctrlUp = document.getElementById('ctrl-up');
  const ctrlDown = document.getElementById('ctrl-down');

  ctrlUp.addEventListener('mousedown', () => { keys.up = true; });
  ctrlUp.addEventListener('mouseup', () => { keys.up = false; });
  ctrlUp.addEventListener('mouseleave', () => { keys.up = false; });
  ctrlUp.addEventListener('touchstart', (e) => { e.preventDefault(); keys.up = true; });
  ctrlUp.addEventListener('touchend', () => { keys.up = false; });

  ctrlDown.addEventListener('mousedown', () => { keys.down = true; });
  ctrlDown.addEventListener('mouseup', () => { keys.down = false; });
  ctrlDown.addEventListener('mouseleave', () => { keys.down = false; });
  ctrlDown.addEventListener('touchstart', (e) => { e.preventDefault(); keys.down = true; });
  ctrlDown.addEventListener('touchend', () => { keys.down = false; });

  // Direct touch steering on game canvas for mobile screens
  function handleGameCanvasTouch(e) {
    if (!gameActive || !gamePlaying) return;
    if (e.touches && e.touches.length > 0) {
      const touch = e.touches[0];
      if (touch.clientY < window.innerHeight / 2) {
        keys.up = true;
        keys.down = false;
      } else {
        keys.down = true;
        keys.up = false;
      }
    }
  }

  gameCanvas.addEventListener('touchstart', (e) => {
    if (!gameActive || !gamePlaying) return;
    e.preventDefault();
    handleGameCanvasTouch(e);
  }, { passive: false });

  gameCanvas.addEventListener('touchmove', (e) => {
    if (!gameActive || !gamePlaying) return;
    e.preventDefault();
    handleGameCanvasTouch(e);
  }, { passive: false });

  gameCanvas.addEventListener('touchend', (e) => {
    if (!gameActive || !gamePlaying) return;
    keys.up = false;
    keys.down = false;
  }, { passive: false });

  // Connect overlay actions
  document.getElementById('game-start-btn').addEventListener('click', startGame);
  document.getElementById('game-retry-btn').addEventListener('click', startGame);
  document.getElementById('game-back-btn').addEventListener('click', exitMinigame);
  document.getElementById('game-exit-btn').addEventListener('click', exitMinigame);

  function initMinigame() {
    gameActive = true;
    gamePlaying = false;
    gameScore = 0;
    stopRainEffect();
    
    // Hide default site layouts
    welcomeScreen.classList.add('hidden');
    taleReader.classList.remove('active');
    bookMenu.style.display = 'none';
    document.querySelector('.controls-group').style.display = 'none';
    backToTop.classList.remove('visible');
    
    // Hide companion firefly
    fireflyEl.style.display = 'none';
    
    // Show game overlay
    const gameScreen = document.getElementById('game-screen');
    gameScreen.classList.remove('hidden');
    
    document.getElementById('game-score').innerText = '0';
    document.getElementById('game-high-score').innerText = gameHighScore;
    
    document.getElementById('game-start-overlay').classList.remove('hidden');
    document.getElementById('game-over-overlay').classList.add('hidden');
    
    resizeGameCanvas();
    window.addEventListener('resize', resizeGameCanvas, { passive: true });
    window.addEventListener('keydown', handleGameKeyDown);
    window.addEventListener('keyup', handleGameKeyUp);
    
    resetGameEntities();
    drawGame();
  }

  function resetGameEntities() {
    player.y = 300;
    player.velocity = 0;
    player.targetVelocity = 0;
    player.rotation = 0;
    player.trail = [];
    
    obstacles = [];
    collectibleStars = [];
    gameParticles = [];
    obstacleSpawnTimer = 0;
    starSpawnTimer = 100; // wait a bit before first star
    gameSpeed = 5;
    frameCount = 0;
    gameScore = 0;
  }

  function startGame() {
    resetGameEntities();
    gamePlaying = true;
    
    document.getElementById('game-start-overlay').classList.add('hidden');
    document.getElementById('game-over-overlay').classList.add('hidden');
    
    gameLoopId = requestAnimationFrame(gameLoop);
  }

  function gameLoop(timestamp) {
    if (!gamePlaying) return;
    
    updateGameLogic();
    drawGame();
    
    gameLoopId = requestAnimationFrame(gameLoop);
  }

  function updateGameLogic() {
    frameCount++;
    
    // Increment survival score
    gameScore += 0.08;
    document.getElementById('game-score').innerText = Math.floor(gameScore);
    
    // Gradually increase game speed
    gameSpeed = 5.2 + (gameScore * 0.005);
    
    // Physics movements
    if (keys.up) {
      player.targetVelocity = -7;
    } else if (keys.down) {
      player.targetVelocity = 7;
    } else {
      player.targetVelocity = 0.5; // slight natural drift down
    }
    
    player.velocity += (player.targetVelocity - player.velocity) * 0.12;
    player.y += player.velocity;
    
    // Bound player
    const limitY = 40;
    if (player.y < limitY) {
      player.y = limitY;
      player.velocity = 0;
    }
    if (player.y > GAME_HEIGHT - limitY) {
      player.y = GAME_HEIGHT - limitY;
      player.velocity = 0;
    }
    
    // Rotation based on movement direction
    player.rotation = player.velocity * 0.045;
    
    // Add firefly trail sparks
    if (frameCount % 2 === 0) {
      // Spawn at rear
      const angle = player.rotation;
      const backX = player.x - Math.cos(angle) * 16;
      const backY = player.y - Math.sin(angle) * 6;
      
      player.trail.push({
        x: backX,
        y: backY + (Math.random() - 0.5) * 6,
        size: 4 + Math.random() * 5,
        opacity: 0.85,
        decay: 0.025 + Math.random() * 0.02
      });
    }
    
    // Update player trail sparks
    player.trail.forEach((p, idx) => {
      p.x -= gameSpeed * 0.35;
      p.opacity -= p.decay;
      if (p.opacity <= 0) {
        player.trail.splice(idx, 1);
      }
    });
    
    // Spawning Obstacles
    obstacleSpawnTimer -= gameSpeed;
    if (obstacleSpawnTimer <= 0) {
      spawnObstacle();
      // Distance frequency based on score
      const minGap = Math.max(160, 240 - gameScore * 0.05);
      obstacleSpawnTimer = minGap + Math.random() * 150;
    }
    
    // Update obstacles
    obstacles.forEach((obs, idx) => {
      obs.x -= gameSpeed;
      
      if (checkCollision(player, obs)) {
        triggerGameOver();
      }
      
      if (obs.x + obs.width < -20) {
        obstacles.splice(idx, 1);
      }
    });
    
    // Spawning collectible stars
    starSpawnTimer -= gameSpeed;
    if (starSpawnTimer <= 0) {
      spawnStar();
      starSpawnTimer = 200 + Math.random() * 300;
    }
    
    // Update stars
    collectibleStars.forEach((star, idx) => {
      star.x -= gameSpeed;
      
      // Collision check
      const dist = Math.hypot(player.x - star.x, player.y - star.y);
      if (dist < player.radius + star.radius) {
        // Collect star!
        gameScore += 40;
        createStarExplosion(star.x, star.y);
        collectibleStars.splice(idx, 1);
        document.getElementById('game-score').innerText = Math.floor(gameScore);
      } else if (star.x + star.radius * 2 < -20) {
        collectibleStars.splice(idx, 1);
      }
    });
    
    // Update active explosion particles
    gameParticles.forEach((p, idx) => {
      p.x += p.vx;
      p.y += p.vy;
      p.opacity -= p.decay;
      if (p.opacity <= 0) {
        gameParticles.splice(idx, 1);
      }
    });
  }

  function spawnObstacle() {
    const isTree = Math.random() < 0.55;
    
    if (isTree) {
      const w = 55 + Math.random() * 30;
      const h = 140 + Math.random() * 100;
      obstacles.push({
        type: 'tree',
        x: gameWidth + 20,
        y: GAME_HEIGHT - h,
        width: w,
        height: h
      });
    } else {
      const w = 80 + Math.random() * 45;
      const h = 55 + Math.random() * 35;
      const y = 30 + Math.random() * 70; // spawn in top section
      obstacles.push({
        type: 'cloud',
        x: gameWidth + 20,
        y: y,
        width: w,
        height: h
      });
    }
  }

  function spawnStar() {
    const y = 170 + Math.random() * 260; // middle path
    collectibleStars.push({
      x: gameWidth + 20,
      y: y,
      radius: 9,
      pulse: Math.random() * Math.PI
    });
  }

  function checkCollision(pl, obs) {
    const closestX = Math.max(obs.x, Math.min(pl.x, obs.x + obs.width));
    const closestY = Math.max(obs.y, Math.min(pl.y, obs.y + obs.height));
    
    const distanceX = pl.x - closestX;
    const distanceY = pl.y - closestY;
    const distanceSquared = (distanceX * distanceX) + (distanceY * distanceY);
    
    // Forgiving collision box: use 75% of the radius
    const hitRadius = pl.radius * 0.75;
    return distanceSquared < (hitRadius * hitRadius);
  }

  function drawGame() {
    const isDayMode = document.documentElement.classList.contains('day-mode');
    
    gameCtx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);
    
    gameCtx.save();
    const scale = gameCanvas.height / GAME_HEIGHT;
    gameCtx.scale(scale, scale);
    
    // 1. Draw parallax stars background in Night Mode
    if (!isDayMode) {
      drawBackgroundStars();
    }
    
    // 2. Draw stars (collectibles)
    collectibleStars.forEach(star => {
      star.pulse += 0.08;
      const pulseRadius = star.radius + Math.sin(star.pulse) * 2;
      
      gameCtx.save();
      gameCtx.shadowBlur = 12;
      gameCtx.shadowColor = '#ffea00';
      gameCtx.fillStyle = '#ffea00';
      
      const cx = star.x;
      const cy = star.y;
      const spikes = 5;
      const outerRadius = pulseRadius;
      const innerRadius = pulseRadius * 0.42;
      let rot = Math.PI / 2 * 3;
      let x = cx;
      let y = cy;
      const step = Math.PI / spikes;

      gameCtx.beginPath();
      gameCtx.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        gameCtx.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        gameCtx.lineTo(x, y);
        rot += step;
      }
      gameCtx.lineTo(cx, cy - outerRadius);
      gameCtx.closePath();
      gameCtx.fill();
      gameCtx.restore();
    });

    // 3. Draw explosion particles
    gameParticles.forEach(p => {
      gameCtx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${p.opacity})`;
      gameCtx.beginPath();
      gameCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      gameCtx.fill();
    });
    
    // 4. Draw firefly trail sparks
    player.trail.forEach(p => {
      const glowColor = isDayMode ? `rgba(255, 159, 0, ${p.opacity})` : `rgba(204, 255, 0, ${p.opacity})`;
      gameCtx.fillStyle = glowColor;
      gameCtx.beginPath();
      gameCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      gameCtx.fill();
    });

    // 5. Draw player model
    gameCtx.save();
    gameCtx.translate(player.x, player.y);
    gameCtx.rotate(player.rotation);
    
    const w = player.width;
    const h = player.height;
    
    gameCtx.drawImage(gameFireflyImg, -w / 2, -h / 2, w, h);
    gameCtx.restore();

    // 6. Draw Obstacles
    obstacles.forEach(obs => {
      if (obs.type === 'tree') {
        drawTree(obs.x, obs.y, obs.width, obs.height, isDayMode);
      } else {
        drawCloud(obs.x, obs.y, obs.width, obs.height, isDayMode);
      }
    });

    gameCtx.restore();
  }

  // Sketchy line helper for hand-drawn look
  function sketchLine(x1, y1, x2, y2, color, width, wiggles = 2) {
    gameCtx.save();
    gameCtx.strokeStyle = color;
    gameCtx.lineWidth = width;
    gameCtx.lineCap = 'round';
    gameCtx.lineJoin = 'round';
    
    for (let w = 0; w < wiggles; w++) {
      gameCtx.beginPath();
      gameCtx.moveTo(x1, y1);
      
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy);
      
      if (len > 8) {
        const segments = Math.max(2, Math.floor(len / 35));
        for (let i = 1; i < segments; i++) {
          const t = i / segments;
          const px = x1 + dx * t + (Math.random() - 0.5) * 1.5;
          const py = y1 + dy * t + (Math.random() - 0.5) * 1.5;
          gameCtx.lineTo(px, py);
        }
      }
      
      const rx2 = x2 + (Math.random() - 0.5) * 1.2;
      const ry2 = y2 + (Math.random() - 0.5) * 1.2;
      gameCtx.lineTo(rx2, ry2);
      gameCtx.stroke();
    }
    gameCtx.restore();
  }

  // Sketchy closed polygon helper for hand-drawn look
  function sketchPolygon(points, strokeColor, fillColor, strokeWidth, wiggles = 2) {
    if (points.length < 3) return;
    
    gameCtx.save();
    
    if (fillColor) {
      gameCtx.fillStyle = fillColor;
      gameCtx.beginPath();
      gameCtx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        gameCtx.lineTo(points[i].x, points[i].y);
      }
      gameCtx.closePath();
      gameCtx.fill();
    }
    
    for (let w = 0; w < wiggles; w++) {
      gameCtx.strokeStyle = strokeColor;
      gameCtx.lineWidth = strokeWidth;
      gameCtx.lineCap = 'round';
      gameCtx.lineJoin = 'round';
      gameCtx.beginPath();
      
      const startX = points[0].x + (Math.random() - 0.5) * 1.5;
      const startY = points[0].y + (Math.random() - 0.5) * 1.5;
      gameCtx.moveTo(startX, startY);
      
      for (let i = 1; i < points.length; i++) {
        const pt = points[i];
        const prevPt = points[i - 1];
        
        const dx = pt.x - prevPt.x;
        const dy = pt.y - prevPt.y;
        const len = Math.hypot(dx, dy);
        
        if (len > 8) {
          const segments = Math.max(2, Math.floor(len / 35));
          for (let s = 1; s < segments; s++) {
            const t = s / segments;
            const px = prevPt.x + dx * t + (Math.random() - 0.5) * 1.5;
            const py = prevPt.y + dy * t + (Math.random() - 0.5) * 1.5;
            gameCtx.lineTo(px, py);
          }
        }
        
        gameCtx.lineTo(pt.x + (Math.random() - 0.5) * 1.2, pt.y + (Math.random() - 0.5) * 1.2);
      }
      
      const lastPt = points[points.length - 1];
      const dx = startX - lastPt.x;
      const dy = startY - lastPt.y;
      const len = Math.hypot(dx, dy);
      if (len > 8) {
        const segments = Math.max(2, Math.floor(len / 35));
        for (let s = 1; s < segments; s++) {
          const t = s / segments;
          const px = lastPt.x + dx * t + (Math.random() - 0.5) * 1.5;
          const py = lastPt.y + dy * t + (Math.random() - 0.5) * 1.5;
          gameCtx.lineTo(px, py);
        }
      }
      gameCtx.lineTo(startX, startY);
      gameCtx.stroke();
    }
    
    gameCtx.restore();
  }

  function drawTree(x, y, w, h, isDay) {
    gameCtx.save();
    
    const trunkW = w * 0.22;
    const trunkH = h * 0.24;
    const trunkX = x + (w - trunkW) / 2;
    const trunkY = y + h - trunkH;
    
    const foliageY = y;
    const foliageH = h - trunkH;
    const foliageW = w;
    
    const strokeColor = isDay ? '#4a3f35' : 'rgba(204, 255, 0, 0.85)';
    const trunkFill = isDay ? 'rgba(141, 110, 99, 0.85)' : 'rgba(15, 25, 20, 0.75)';
    const foliageFill = isDay ? 'rgba(74, 140, 80, 0.85)' : 'rgba(6, 10, 22, 0.85)';
    const widthVal = isDay ? 1.6 : 2.2;
    const detailColor = isDay ? 'rgba(74, 63, 53, 0.6)' : 'rgba(204, 255, 0, 0.5)';
    
    const trunkPoints = [
      { x: trunkX, y: trunkY },
      { x: trunkX + trunkW, y: trunkY },
      { x: trunkX + trunkW, y: y + h },
      { x: trunkX, y: y + h }
    ];
    sketchPolygon(trunkPoints, strokeColor, trunkFill, widthVal, 2);
    
    sketchLine(trunkX + trunkW * 0.35, trunkY + 4, trunkX + trunkW * 0.35, y + h - 4, detailColor, widthVal * 0.6, 1);
    sketchLine(trunkX + trunkW * 0.65, trunkY + 8, trunkX + trunkW * 0.65, y + h - 4, detailColor, widthVal * 0.6, 1);
    
    for (let i = 0; i < 3; i++) {
      const layerY = foliageY + (foliageH * 0.28) * i;
      const layerH = foliageH * 0.58;
      const layerW = foliageW * (1 - i * 0.18);
      const layerX = x + (w - layerW) / 2;
      
      const fPoints = [
        { x: layerX + layerW / 2, y: layerY },
        { x: layerX + layerW, y: layerY + layerH },
        { x: layerX, y: layerY + layerH }
      ];
      sketchPolygon(fPoints, strokeColor, foliageFill, widthVal, 2);
      
      const cx = layerX + layerW / 2;
      const my = layerY + layerH * 0.55;
      sketchLine(cx, layerY + layerH * 0.15, cx, layerY + layerH * 0.85, detailColor, widthVal * 0.6, 1);
      sketchLine(cx, my, cx - layerW * 0.2, my + layerH * 0.15, detailColor, widthVal * 0.5, 1);
      sketchLine(cx, my - layerH * 0.15, cx + layerW * 0.2, my - layerH * 0.05, detailColor, widthVal * 0.5, 1);
    }
    
    gameCtx.restore();
  }

  function drawCloud(x, y, w, h, isDay) {
    gameCtx.save();
    
    const cx = x + w / 2;
    const cy = y + h / 2;
    const r = h * 0.42;
    
    const strokeColor = isDay ? '#4a3f35' : 'rgba(0, 210, 255, 0.85)';
    const cloudFill = isDay ? 'rgba(240, 245, 250, 0.9)' : 'rgba(12, 18, 42, 0.75)';
    const widthVal = isDay ? 1.6 : 2.2;
    const detailColor = isDay ? 'rgba(74, 63, 53, 0.55)' : 'rgba(0, 210, 255, 0.5)';
    
    const points = [];
    
    const cx1 = cx - w * 0.22;
    const cy1 = cy + h * 0.08;
    const r1 = r * 0.8;
    const startAngle1 = Math.PI * 0.75;
    const endAngle1 = Math.PI * 1.8;
    for (let a = startAngle1; a <= endAngle1; a += 0.18) {
      points.push({ x: cx1 + Math.cos(a) * r1, y: cy1 + Math.sin(a) * r1 });
    }
    
    const cx2 = cx;
    const cy2 = cy - h * 0.1;
    const r2 = r * 1.15;
    const startAngle2 = Math.PI * 1.22;
    const endAngle2 = Math.PI * 1.78;
    for (let a = startAngle2; a <= endAngle2; a += 0.18) {
      points.push({ x: cx2 + Math.cos(a) * r2, y: cy2 + Math.sin(a) * r2 });
    }
    
    const cx3 = cx + w * 0.22;
    const cy3 = cy + h * 0.08;
    const r3 = r * 0.8;
    const startAngle3 = Math.PI * 1.15;
    const endAngle3 = Math.PI * 2.25;
    for (let a = startAngle3; a <= endAngle3; a += 0.18) {
      points.push({ x: cx3 + Math.cos(a) * r3, y: cy3 + Math.sin(a) * r3 });
    }
    
    points.push({ x: cx + w * 0.32, y: cy + h * 0.3 });
    points.push({ x: cx - w * 0.32, y: cy + h * 0.3 });
    
    sketchPolygon(points, strokeColor, cloudFill, widthVal, 2);
    
    sketchLine(cx - w * 0.15, cy + h * 0.08, cx + w * 0.05, cy + h * 0.08, detailColor, widthVal * 0.7, 1);
    sketchLine(cx - w * 0.05, cy + h * 0.18, cx + w * 0.18, cy + h * 0.18, detailColor, widthVal * 0.7, 1);
    
    gameCtx.restore();
  }

  function drawBackgroundStars() {
    gameBgStars.forEach(s => {
      s.phase += s.blinkSpeed;
      
      const scrollX = (s.x - gameScore * 0.25) % (gameWidth + 100);
      const drawX = scrollX < -15 ? scrollX + (gameWidth + 115) : scrollX;
      
      const opacity = 0.22 + (Math.sin(s.phase) + 1) * 0.35;
      gameCtx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      gameCtx.beginPath();
      gameCtx.arc(drawX, s.y, s.size, 0, Math.PI * 2);
      gameCtx.fill();
    });
  }

  function createStarExplosion(x, y) {
    for (let i = 0; i < 12; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 3.5;
      gameParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 2.5,
        r: 255,
        g: 234,
        b: 0,
        opacity: 1,
        decay: 0.02 + Math.random() * 0.03
      });
    }
  }

  function createCrashExplosion(x, y) {
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 5.5;
      gameParticles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 4,
        r: Math.random() < 0.5 ? 255 : (Math.random() < 0.5 ? 255 : 204),
        g: Math.random() < 0.5 ? 100 : (Math.random() < 0.5 ? 190 : 255),
        b: 0,
        opacity: 1,
        decay: 0.015 + Math.random() * 0.025
      });
    }
  }

  function triggerGameOver() {
    gamePlaying = false;
    cancelAnimationFrame(gameLoopId);
    
    const finalScore = Math.floor(gameScore);
    if (finalScore > gameHighScore) {
      gameHighScore = finalScore;
      localStorage.setItem('firefly_high_score', gameHighScore);
      document.getElementById('game-high-score').innerText = gameHighScore;
    }
    
    createCrashExplosion(player.x, player.y);
    drawGame();
    
    const t = TRANSLATIONS[currentLang];
    const scoreMsg = t.gameOverScoreText.replace('{score}', finalScore);
    document.getElementById('game-over-score-text').innerText = scoreMsg;
    
    setTimeout(() => {
      if (gameActive && !gamePlaying) {
        document.getElementById('game-over-overlay').classList.remove('hidden');
      }
    }, 450);
  }

  function exitMinigame() {
    gameActive = false;
    gamePlaying = false;
    cancelAnimationFrame(gameLoopId);
    
    window.removeEventListener('resize', resizeGameCanvas);
    window.removeEventListener('keydown', handleGameKeyDown);
    window.removeEventListener('keyup', handleGameKeyUp);
    
    document.getElementById('game-screen').classList.add('hidden');
    
    if (currentTale !== null) {
      document.getElementById('tale-reader').classList.add('active');
    } else {
      document.getElementById('welcome-screen').classList.remove('hidden');
    }
    bookMenu.style.display = '';
    document.querySelector('.controls-group').style.display = '';
    
    fireflyEl.style.display = '';
  }

  // Init language UI
  translateUI();

  // Start the firefly update loop
  requestAnimationFrame(updateFirefly);

})();
