// Openly licensed photos of the towns themselves, from Wikimedia Commons, used
// for city page heroes and the round photos on the "Nearby" cards. Only the
// credit-free ones (CC0, public domain) are shown; see location-photos.ts.
import type { Photo } from "./locations";

const cc = (author: string, license: string, licenseUrl: string | undefined, source: string) => ({ author, license, licenseUrl, source });

export const placePhotos: Record<string, Photo[]> = {
  "oxnard": [
    { src: "/images/places/oxnard-1.jpg", alt: "Oxnard, California", credit: cc("Tori Sloane", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Embassy_Suites_Lobby_Front,_Oxnard,_CA,USA_May_2009_-_panoramio_(cropped).jpg") },
    { src: "/images/places/oxnard-2.jpg", alt: "Another view of Oxnard, California", credit: cc("Fettlemap", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:CI_Harbor_Panorama_(cropped).jpg") },
    { src: "/images/places/oxnard-3.jpg", alt: "Another view of Oxnard, California", credit: cc("TOLocal", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Cal_lutheran_university_oxnard_center.jpg") },
  ],
  "ojai": [
    { src: "/images/places/ojai-1.jpg", alt: "Ojai, California", credit: cc("John Clifford", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Besant_Hill_School_Eos_Dorm.jpg") },
  ],
  "santa-paula": [
    { src: "/images/places/santa-paula-1.jpg", alt: "Santa Paula, California", credit: cc("Ken Lund from Reno, Nevada, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Santa_Paula_and_Oxnard,_California_(21399010458).jpg") },
  ],
  "saticoy": [
    { src: "/images/places/saticoy-1.jpg", alt: "Saticoy, California", credit: cc("Trackinfo", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Saticoy.JPG") },
    { src: "/images/places/saticoy-2.jpg", alt: "Another view of Saticoy, California", credit: cc("Fettlemap", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Saticoy_Depot.jpg") },
  ],
  "el-rio": [
    { src: "/images/places/el-rio-1.jpg", alt: "El Rio, California", credit: cc("Fettlemap", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Roger_Jones_Community_Center.jpg") },
  ],
  "camarillo": [
    { src: "/images/places/camarillo-1.jpg", alt: "Camarillo, California", credit: cc("Fettlemap", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Mary_Magdalene_Chapel_(cropped).jpg") },
  ],
  "port-hueneme": [
    { src: "/images/places/port-hueneme-1.jpg", alt: "Port Hueneme, California", credit: cc("Thomas from USA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Point_Hueneme_Lighthouse.jpg") },
    { src: "/images/places/port-hueneme-2.jpg", alt: "Another view of Port Hueneme, California", credit: cc("U.S. Navy photo by Melinda Larson", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Port_Huneme,_California_(USA),_13_December_2020_(200213-N-GO110-012).JPG") },
  ],
  "ventura": [
    { src: "/images/places/ventura-1.jpg", alt: "Ventura, California", credit: cc("Don Ramey Logan", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Ventura_California_Aerial_Photo_Don_Ramey_Logan.jpg") },
    { src: "/images/places/ventura-2.jpg", alt: "Another view of Ventura, California", credit: cc("Cbl62", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Casa_de_Anza_(Ventura,_California).jpg") },
  ],
  "somis": [
    { src: "/images/places/somis-1.jpg", alt: "Somis, California", credit: cc("Fettlemap", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Fulkerson_Hardware.jpg") },
  ],
  "moorpark": [
    { src: "/images/places/moorpark-1.jpg", alt: "Moorpark, California", credit: cc("Justin N", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Moorpark_Metrolink.jpg") },
    { src: "/images/places/moorpark-2.jpg", alt: "Another view of Moorpark, California", credit: cc("Adbar", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:CA_118_Moorpark.jpg") },
  ],
  "thousand-oaks": [
    { src: "/images/places/thousand-oaks-1.jpg", alt: "Thousand Oaks, California", credit: cc("Niceley", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mount-Clef-Ridge-Wildwood-Thousand-Oaks-Mountclef.jpg") },
    { src: "/images/places/thousand-oaks-2.jpg", alt: "Another view of Thousand Oaks, California", credit: cc("Coolcaesar", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Amgenheadquarters.jpg") },
  ],
  "newbury-park": [
    { src: "/images/places/newbury-park-1.jpg", alt: "Newbury Park, California", credit: cc("Seanydelight", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Backbone_Trail_near_Mishe_Mokwa.jpg") },
  ],
  "westlake": [
    { src: "/images/places/westlake-1.jpg", alt: "Westlake, California", credit: cc("Niceley", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Aerial-of-Westlake-Lake-in-Westlake-Village.jpg") },
    { src: "/images/places/westlake-2.jpg", alt: "Another view of Westlake, California", credit: cc("TOLocal", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Las_virgenes_reservoir_westlake_village.jpg") },
  ],
  "simi-valley": [
    { src: "/images/places/simi-valley-1.jpg", alt: "Simi Valley, California", credit: cc("TOLocal", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Bard_Lake.jpg") },
    { src: "/images/places/simi-valley-2.jpg", alt: "Another view of Simi Valley, California", credit: cc("Alfred Twu", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Simi-Valley-Aerial-from-west-with-mountains-August-2014.jpg") },
    { src: "/images/places/simi-valley-3.jpg", alt: "Another view of Simi Valley, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Santa_Susana_Pass_Rd_west_from_Topanga.jpg") },
  ],
  "agoura-hills": [
    { src: "/images/places/agoura-hills-1.jpg", alt: "Agoura Hills, California", credit: cc("Arspickles17 at English Wikipedia", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Agouravista.jpg") },
    { src: "/images/places/agoura-hills-2.jpg", alt: "Another view of Agoura Hills, California", credit: cc("Sarov702", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Agoura_Hills,_CA_morning_fog.jpg") },
    { src: "/images/places/agoura-hills-3.jpg", alt: "Another view of Agoura Hills, California", credit: cc("Arspickles17", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Agouraestate.jpg") },
  ],
  "santa-susana": [
    { src: "/images/places/santa-susana-1.jpg", alt: "Santa Susana, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Santa_Susana_Depot_view_from_southwest_2014-11-13.jpg") },
    { src: "/images/places/santa-susana-2.jpg", alt: "Another view of Santa Susana, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Grandma_Prisbrey%27s_Bottle_Village.jpg") },
  ],
  "oak-park": [
    { src: "/images/places/oak-park-1.jpg", alt: "Oak Park, California", credit: cc("King of Hearts", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Lang_Ranch_Oakbrook_North_Ranch_Thousand_Oaks_July_2021_HDR.jpg") },
  ],
  "los-angeles": [
    { src: "/images/places/los-angeles-1.jpg", alt: "Los Angeles, California", credit: cc("Gnaphron", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Hollywood_sign_(8485145044).jpg") },
    { src: "/images/places/los-angeles-2.jpg", alt: "Another view of Los Angeles, California", credit: cc("American Film Institute", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2_2011-09-29_WarnerBldg_Facade_SP-Pano1_(cropped).jpg") },
    { src: "/images/places/los-angeles-3.jpg", alt: "Another view of Los Angeles, California", credit: cc("wolfgang.mller54 from Niedersachsen /Germany", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Chinese_Theatre_(26776735090).jpg") },
  ],
  "goleta": [
    { src: "/images/places/goleta-1.jpg", alt: "Goleta, California", credit: cc("John Wiley User:Jw4nvc - Santa Barbara, California", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Aerial-GoletaArea.jpg") },
    { src: "/images/places/goleta-2.jpg", alt: "Another view of Goleta, California", credit: cc("Damian Gadal", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Fishing_hangout_on_Goleta_Pier_(5979502151).jpg") },
    { src: "/images/places/goleta-3.jpg", alt: "Another view of Goleta, California", credit: cc("Dreamyshade", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Barnsdall-Rio_Grande_gas_station,_Goleta.jpg") },
  ],
  "montecito": [
    { src: "/images/places/montecito-1.jpg", alt: "Montecito, California", credit: cc("Mike Boucher", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Casa_del_Herrero_(Montecito,_CA).jpg") },
    { src: "/images/places/montecito-2.jpg", alt: "Another view of Montecito, California", credit: cc("Damian Gadal", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Beach_Casualty_(5048618830).jpg") },
  ],
  "mission-canyon": [
    { src: "/images/places/mission-canyon-1.jpg", alt: "Mission Canyon, California", credit: cc("Niranjan Arminius", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:SBCA_SantaYnez_NB_20170912.jpg") },
    { src: "/images/places/mission-canyon-2.jpg", alt: "Another view of Mission Canyon, California", credit: cc("Antandrus at English Wikipedia", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:SBBotanicGardens2.JPG") },
  ],
  "summerland": [
    { src: "/images/places/summerland-1.jpg", alt: "Summerland, California", credit: cc("Taken by Antandrus", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Summerlandca.jpg") },
    { src: "/images/places/summerland-2.jpg", alt: "Another view of Summerland, California", credit: cc("Antandrus at en.wikipedia", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:SummerlandOilFieldToday1.jpg") },
  ],
  "carpinteria": [
    { src: "/images/places/carpinteria-1.jpg", alt: "Carpinteria, California", credit: cc("Thomas Camargo", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Carpinteria,_California_-_panoramio_(19).jpg") },
    { src: "/images/places/carpinteria-3.jpg", alt: "A view of Carpinteria, California", credit: cc("Calahan59", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Carpinteriasunset1_(cropped).jpg") },
  ],
  "isla-vista": [
    { src: "/images/places/isla-vista-1.jpg", alt: "Isla Vista, California", credit: cc("Nandaro", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Isla_Vista_CA_(2014)_01.JPG") },
    { src: "/images/places/isla-vista-2.jpg", alt: "Another view of Isla Vista, California", credit: cc("Rockero at en.wikipedia", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Isla-Vista-Co-op.jpg") },
  ],
  "orcutt": [
    { src: "/images/places/orcutt-1.jpg", alt: "Orcutt, California", credit: cc("Orcutteer", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:Orcutt,_California.jpg") },
  ],
  "guadalupe": [
    { src: "/images/places/guadalupe-1.jpg", alt: "Guadalupe, California", credit: cc("Eric Polk", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Guadalupe,_CA_City_Hall_-_panoramio.jpg") },
    { src: "/images/places/guadalupe-2.jpg", alt: "Another view of Guadalupe, California", credit: cc("User:Geographer", "CC BY 1.0", "https://creativecommons.org/licenses/by/1.0", "https://commons.wikimedia.org/wiki/File:CentralCoast_Guadalupe2.jpg") },
  ],
  "los-alamos": [
    { src: "/images/places/los-alamos-1.jpg", alt: "Los Alamos, California", credit: cc("NHRHS2010", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Bell_Street_Los_Alamos.jpg") },
    { src: "/images/places/los-alamos-2.jpg", alt: "Another view of Los Alamos, California", credit: cc("Harold Litwiler from Santa Ynez, USA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:The_Victorian_Inn_of_Los_Alamos_California.jpg") },
  ],
  "vandenberg-village": [
    { src: "/images/places/vandenberg-village-1.jpg", alt: "Vandenberg Village, California", credit: cc("Antandrus at English Wikipedia", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:VandenbergVillage.jpg") },
  ],
  "lompoc": [
    { src: "/images/places/lompoc-1.jpg", alt: "Lompoc, California", credit: cc("John Bergez General Custer", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5", "https://commons.wikimedia.org/wiki/File:La_Purisima_Mission.jpg") },
    { src: "/images/places/lompoc-3.jpg", alt: "A view of Lompoc, California", credit: cc("Annette Teng", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Lompoc_-_panoramio_(1)_(cropped).jpg") },
  ],
  "new-cuyama": [
    { src: "/images/places/new-cuyama-1.jpg", alt: "New Cuyama, California", credit: cc("Eric Shalov", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:New_Cuyama_from_Cessna_172,_20250526.jpg") },
  ],
  "santa-barbara": [
    { src: "/images/places/santa-barbara-1.jpg", alt: "Santa Barbara, California", credit: cc("Ymblanter", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Casa_de_la_Guerra_right_side.jpg") },
    { src: "/images/places/santa-barbara-2.jpg", alt: "Another view of Santa Barbara, California", credit: cc("Rebecca Stanek", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Cliffs_at_Arroyo_Burro_Beach_Park.jpg") },
  ],
  "hope-ranch": [
    { src: "/images/places/hope-ranch-1.jpg", alt: "Hope Ranch, California", credit: cc("Taken by Antandrus", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Hope_ranch_east_entrance.jpg") },
  ],
  "glendale": [
    { src: "/images/places/glendale-1.jpg", alt: "Glendale, California", credit: cc("Quintin Soloviev", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:Glendale,_California_skyline.jpg") },
  ],
  "burbank": [
    { src: "/images/places/burbank-1.jpg", alt: "Burbank, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Burbank_media_district_from_Griffith_Park_2015-11-07.jpg") },
    { src: "/images/places/burbank-2.jpg", alt: "Another view of Burbank, California", credit: cc("Rick DeLasure", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Bobhope_airport_09.jpg") },
    { src: "/images/places/burbank-3.jpg", alt: "Another view of Burbank, California", credit: cc("Platinummedia", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:BURBANKAerial2022.jpg") },
  ],
  "pasadena": [
    { src: "/images/places/pasadena-1.jpg", alt: "Pasadena, California", credit: cc("David Wakely", "CC BY-SA 2.5", "https://creativecommons.org/licenses/by-sa/2.5", "https://commons.wikimedia.org/wiki/File:Pasadena_City_Hall_David_Wakely_(cropped).jpg") },
    { src: "/images/places/pasadena-2.jpg", alt: "Another view of Pasadena, California", credit: cc("Bobak Ha'Eri", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:2008-1226-Pasadena-001-AmbassadorCollege-pan.JPG") },
    { src: "/images/places/pasadena-3.jpg", alt: "Another view of Pasadena, California", credit: cc("Bobak Ha'Eri", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:2008-1226-Pasadena-005-FullerTS_(cropped).jpg") },
  ],
  "santa-monica": [
    { src: "/images/places/santa-monica-1.jpg", alt: "Santa Monica, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Charmont_Apartments,_Santa_Monica.JPG") },
    { src: "/images/places/santa-monica-2.jpg", alt: "Another view of Santa Monica, California", credit: cc("Pi.1415926535", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Gold_Line_train_leaving_Downtown_Santa_Monica_station,_July_2017.JPG") },
    { src: "/images/places/santa-monica-3.jpg", alt: "Another view of Santa Monica, California", credit: cc("Daniel Baker", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:KSMO_east.jpg") },
  ],
  "culver-city": [
    { src: "/images/places/culver-city-1.jpg", alt: "Culver City, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Ballona_Creek_Pedestrian_Bridge_(2004),_Culver_City.jpg") },
    { src: "/images/places/culver-city-2.jpg", alt: "Another view of Culver City, California", credit: cc("HanSangYoon", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:HSY-_Los_Angeles_Metro,_Culver_City,_Platform_View.jpg") },
  ],
  "beverly-hills": [
    { src: "/images/places/beverly-hills-1.jpg", alt: "Beverly Hills, California", credit: cc("Tony Hisgett from Birmingham, UK", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Beverly_Wilshire_Hotel_(15676919512).jpg") },
    { src: "/images/places/beverly-hills-2.jpg", alt: "Another view of Beverly Hills, California", credit: cc("Toglenn", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:All_Saints_Episcopal_Church_2015.jpg") },
    { src: "/images/places/beverly-hills-3.jpg", alt: "Another view of Beverly Hills, California", credit: cc("Nichefinder", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:An_open-air_restaurant_in_Rodeo_Drive,_Beverly_Hills,_Los_Angeles.jpg") },
  ],
  "calabasas": [
    { src: "/images/places/calabasas-1.jpg", alt: "Calabasas, California", credit: cc("brewbooks", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Airborne_over_Calabasas,_California.jpg") },
    { src: "/images/places/calabasas-2.jpg", alt: "Another view of Calabasas, California", credit: cc("Patrick Pelletier", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Calabasas_California_Calabasas_Commons_2014.jpg") },
  ],
  "fillmore": [
    { src: "/images/places/fillmore-1.jpg", alt: "Fillmore, California", credit: cc("Cbl62", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Downtown_Fillmore_(April_2012).JPG") },
    { src: "/images/places/fillmore-2.jpg", alt: "Another view of Fillmore, California", credit: cc("Cbl62", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Fillmore_City_Hall_2012.JPG") },
  ],
  "meiners-oaks": [
    { src: "/images/places/meiners-oaks-1.jpg", alt: "Meiners Oaks, California", credit: cc("LittleT889", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Meiners_Oaks,_California.jpg") },
  ],
  "piru": [
    { src: "/images/places/piru-1.jpg", alt: "Piru, California", credit: cc("tomsaint11", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Lac_Piru_(cropped).jpg") },
    { src: "/images/places/piru-2.jpg", alt: "Another view of Piru, California", credit: cc("Konrad Summers", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Rancho_Camulos_visitor_center.jpg") },
  ],
  "lake-sherwood": [
    { src: "/images/places/lake-sherwood-1.jpg", alt: "Lake Sherwood, California", credit: cc("CameronK23", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Lake_Sherwood.jpg") },
    { src: "/images/places/lake-sherwood-2.jpg", alt: "Another view of Lake Sherwood, California", credit: cc("BrianChap", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:SherwoodAerial.jpg") },
  ],
  "casa-conejo": [
    { src: "/images/places/casa-conejo-1.jpg", alt: "Casa Conejo, California", credit: cc("LittleT889", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Casa_Conejo,_California.jpg") },
    { src: "/images/places/casa-conejo-2.jpg", alt: "Another view of Casa Conejo, California", credit: cc("CameronK23", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Casa_Conejo_and_Santa_Monica_Mountains.jpg") },
  ],
  "solvang": [
    { src: "/images/places/solvang-1.jpg", alt: "Solvang, California", credit: cc("Allie_Caulfield", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Tivoli_Square_Solvang.jpg") },
    { src: "/images/places/solvang-2.jpg", alt: "Another view of Solvang, California", credit: cc("Wikimedia Commons contributor", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Mission_StInes.jpg") },
  ],
  "santa-ynez": [
    { src: "/images/places/santa-ynez-1.jpg", alt: "Santa Ynez, California", credit: cc("Saschaporsche", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Santa_Ynez.jpg") },
    { src: "/images/places/santa-ynez-2.jpg", alt: "Another view of Santa Ynez, California", credit: cc("Thomas Camargo", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Santa_Ynez,_CA_-_panoramio_(2).jpg") },
  ],
  "los-olivos": [
    { src: "/images/places/los-olivos-1.jpg", alt: "Los Olivos, California", credit: cc("Damian Gadal", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Pine_Trader,_Los_Olivos.jpg") },
    { src: "/images/places/los-olivos-2.jpg", alt: "Another view of Los Olivos, California", credit: cc("Damian Gadal", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Los_Olivos_CA.jpg") },
  ],
  "ballard": [
    { src: "/images/places/ballard-1.jpg", alt: "Ballard, California", credit: cc("Armona", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Ballard_School_1B.jpg") },
  ],
  "cuyama": [
    { src: "/images/places/cuyama-1.jpg", alt: "Cuyama, California", credit: cc("JPxG", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Entering_San_Luis_Obispo_County_from_Kern_County_on_California_State_Route_166_westbound.JPG") },
    { src: "/images/places/cuyama-2.jpg", alt: "Another view of Cuyama, California", credit: cc("Alfred Twu", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Cuyama,_California_aerial_view.jpg") },
  ],
  "santa-maria": [
    { src: "/images/places/santa-maria-1.jpg", alt: "Santa Maria, California", credit: cc("Coolcaesar at English Wikipedia", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Lewellen_Justice_Center_(cropped).jpg") },
    { src: "/images/places/santa-maria-2.jpg", alt: "Another view of Santa Maria, California", credit: cc("NHRHS2010", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:CA_135_northern_terminus.jpg") },
  ],
  "alhambra": [
    { src: "/images/places/alhambra-1.jpg", alt: "Alhambra, California", credit: cc("Jey0h (talk)", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Alhambra,_CA.jpg") },
    { src: "/images/places/alhambra-2.jpg", alt: "Another view of Alhambra, California", credit: cc("Whiteboyhalf", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:MKHSauditoriumSouthernFace.jpg") },
  ],
  "arcadia": [
    { src: "/images/places/arcadia-1.jpg", alt: "Arcadia, California", credit: cc("InSapphoWeTrust from Los Angeles, California, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Arcadia_High_School_(8310811059).jpg") },
    { src: "/images/places/arcadia-3.jpg", alt: "A view of Arcadia, California", credit: cc("Daderot at English Wikipedia", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:LA_County_Arboretum_-_fountain.JPG") },
  ],
  "artesia": [
    { src: "/images/places/artesia-1.jpg", alt: "Artesia, California", credit: cc("Ganeshk", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Artesia_20060708_01.JPG") },
    { src: "/images/places/artesia-2.jpg", alt: "Another view of Artesia, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Artesia_branch_-_County_of_Los_Angeles_Public_Library.jpg") },
  ],
  "avalon": [
    { src: "/images/places/avalon-1.jpg", alt: "Avalon, California", credit: cc("Don Ramey Logan", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Avalon_Catalina_Island_California_by_Don_Ramey_Logan.jpg") },
    { src: "/images/places/avalon-2.jpg", alt: "Another view of Avalon, California", credit: cc("Spartan7W", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Avalon_California_Aerial.JPG") },
  ],
  "azusa": [
    { src: "/images/places/azusa-1.jpg", alt: "Azusa, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Azusa_City_Hall.jpg") },
  ],
  "baldwin-park": [
    { src: "/images/places/baldwin-park-1.jpg", alt: "Baldwin Park, California", credit: cc("ASDFGH", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Baldwin_Park_City_Hall_Complex.JPG") },
  ],
  "bell": [
    { src: "/images/places/bell-1.jpg", alt: "Bell, California", credit: cc("Mortis24", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Bell_House.jpg") },
    { src: "/images/places/bell-2.jpg", alt: "Another view of Bell, California", credit: cc("Mortis24", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Bell_House2.jpg") },
  ],
  "bell-gardens": [
    { src: "/images/places/bell-gardens-1.jpg", alt: "Bell Gardens, California", credit: cc("Thomson200", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Parkwest_Bicycle_Casino,_Bell_Gardens_CA_Nov_2026_02.jpg") },
    { src: "/images/places/bell-gardens-2.jpg", alt: "Another view of Bell Gardens, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Veterans_Park_Bell_Gardens_CA_1.jpg") },
  ],
  "bellflower": [
    { src: "/images/places/bellflower-1.jpg", alt: "Bellflower, California", credit: cc("YonderStone", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Bellflower,_CA_City_Hall.jpg") },
    { src: "/images/places/bellflower-2.jpg", alt: "Another view of Bellflower, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Bellflower,_Los_Angeles_County,_California_-_2025_February_06.jpg") },
  ],
  "bradbury": [
    { src: "/images/places/bradbury-1.jpg", alt: "Bradbury, California", credit: cc("Gordonhigh", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Lynsi_Snyder_Bradbury_Home.jpg") },
  ],
  "carson": [
    { src: "/images/places/carson-1.jpg", alt: "Carson, California", credit: cc("The Front Page Online", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Carson_city_hall.jpg") },
    { src: "/images/places/carson-3.jpg", alt: "A view of Carson, California", credit: cc("CSU Dominguez Hills", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:DSC_0262-X5_Leo_F._Cain_Library.jpg") },
  ],
  "cerritos": [
    { src: "/images/places/cerritos-1.jpg", alt: "Cerritos, California", credit: cc("The original uploader was AllyUnion at English Wikipedia.", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Cerritos_Library_1.jpg") },
    { src: "/images/places/cerritos-2.jpg", alt: "Another view of Cerritos, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Cerritos_Civic_Center_-_2026_January.jpg") },
    { src: "/images/places/cerritos-3.jpg", alt: "Another view of Cerritos, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Cerritos_College_Cerritos_CA.jpg") },
  ],
  "claremont": [
    { src: "/images/places/claremont-1.jpg", alt: "Claremont, California", credit: cc("User:Oakshade", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:ClaremontStation.jpg") },
    { src: "/images/places/claremont-2.jpg", alt: "Another view of Claremont, California", credit: cc("Sdkb", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Claremont_City_Hall_from_southeast.jpg") },
  ],
  "commerce": [
    { src: "/images/places/commerce-1.jpg", alt: "Commerce, California", credit: cc("Vathlu", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Carpet_Bazaar_of_Tabriz.JPG") },
  ],
  "compton": [
    { src: "/images/places/compton-1.jpg", alt: "Compton, California", credit: cc("CentennialHighAlumni", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Centennial_High_School.jpg") },
    { src: "/images/places/compton-2.jpg", alt: "Another view of Compton, California", credit: cc("Bahn Mi at English Wikipedia", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Compton_High_School_billboard.jpg") },
  ],
  "covina": [
    { src: "/images/places/covina-1.jpg", alt: "Covina, California", credit: cc("ASDFGH", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Covina_Downtown.jpg") },
  ],
  "cudahy": [
    { src: "/images/places/cudahy-1.jpg", alt: "Cudahy, California", credit: cc("Thomson200", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Clara_Street_Cudahy,_California_Nov_2026_01.jpg") },
  ],
  "diamond-bar": [
    { src: "/images/places/diamond-bar-1.jpg", alt: "Diamond Bar, California", credit: cc("Thebluewriter", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Diamond_Bar_City_Hills.jpg") },
  ],
  "duarte": [
    { src: "/images/places/duarte-1.jpg", alt: "Duarte, California", credit: cc("w:User:matthewstringer", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Helford_Hospital_City_of_Hope.jpg") },
    { src: "/images/places/duarte-2.jpg", alt: "Another view of Duarte, California", credit: cc("Platinummedia", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:CItyofHope2021.jpg") },
  ],
  "el-segundo": [
    { src: "/images/places/el-segundo-1.jpg", alt: "El Segundo, California", credit: cc("EEJCC", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:New_El_Segundo_welcome_sign.jpg") },
    { src: "/images/places/el-segundo-2.jpg", alt: "Another view of El Segundo, California", credit: cc("Jelson25", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Aerial_Mattel_Headquarters_El_Segundo_May_2012.JPG") },
    { src: "/images/places/el-segundo-3.jpg", alt: "Another view of El Segundo, California", credit: cc("Pedro Szekely from Los Angeles, USA", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Chevron_El_Segundo_refinery,_2007.jpg") },
  ],
  "gardena": [
    { src: "/images/places/gardena-1.jpg", alt: "Gardena, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Post_office_Gardena_Boulevard_California_1939_New_Deal_Treasury_Art_Deco_Section_of_Fine_Arts_08.jpg") },
    { src: "/images/places/gardena-2.jpg", alt: "Another view of Gardena, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Donut_King_II_in_Gardena_big_donut_of_California.jpg") },
    { src: "/images/places/gardena-3.jpg", alt: "Another view of Gardena, California", credit: cc("Penny Richards", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:GardenaMaymeDearPublicLibrary.jpg") },
  ],
  "hawaiian-gardens": [
    { src: "/images/places/hawaiian-gardens-1.jpg", alt: "Hawaiian Gardens, California", credit: cc("Laurie Avocado", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Civic_Center_Architecture_(2591799730).jpg") },
    { src: "/images/places/hawaiian-gardens-2.jpg", alt: "Another view of Hawaiian Gardens, California", credit: cc("Ken Lund from Las Vegas, Nevada, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:I-605,_Hawaiian_Gardens,_California_(6026571487).jpg") },
  ],
  "hawthorne": [
    { src: "/images/places/hawthorne-1.jpg", alt: "Hawthorne, California", credit: cc("Famartin", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:2021-10-05_14_23_34_View_southwest_across_Hawthorne,_Los_Angeles_County,_California_from_an_airplane_heading_toward_Los_Angeles_International_Airport.jpg") },
    { src: "/images/places/hawthorne-2.jpg", alt: "Another view of Hawthorne, California", credit: cc("Official SpaceX Photos", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Iridium-4_Mission_(25557986177).jpg") },
  ],
  "hermosa-beach": [
    { src: "/images/places/hermosa-beach-1.jpg", alt: "Hermosa Beach, California", credit: cc("The original uploader was Estrategy at English Wikipedia.", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Hermosa_beach_summer_day.jpg") },
    { src: "/images/places/hermosa-beach-2.jpg", alt: "Another view of Hermosa Beach, California", credit: cc("The original uploader was Estrategy at English Wikipedia.", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:6th_street_and_hermosa_beach_strand.JPG") },
  ],
  "hidden-hills": [
    { src: "/images/places/hidden-hills-1.jpg", alt: "Hidden Hills, California", credit: cc("Unknown authorUnknown author", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Long_Valley_Road_gate,_Hidden_Hills,_California.jpg") },
  ],
  "huntington-park": [
    { src: "/images/places/huntington-park-1.jpg", alt: "Huntington Park, California", credit: cc("Jmiles92", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Pacific_Boulevard_and_Clarendon_Avenue.jpg") },
  ],
  "industry": [
    { src: "/images/places/industry-1.jpg", alt: "City of Industry, California", credit: cc("Caterpillar84", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Casa_nueva_front_(cropped).jpg") },
    { src: "/images/places/industry-3.jpg", alt: "A view of City of Industry, California", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Courtyard_at_Temple_Mansion,_City_of_Industry.JPG") },
  ],
  "inglewood": [
    { src: "/images/places/inglewood-1.jpg", alt: "Inglewood, California", credit: cc("Ken Lund from Reno, Nevada, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Inglewood,_California_(14331081570).jpg") },
    { src: "/images/places/inglewood-2.jpg", alt: "Another view of Inglewood, California", credit: cc("Alexis Doine", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:2026_FIFA_World_Cup_Match_26,_Switzerland_v_Bosnia_and_Herzegovina.jpg") },
  ],
  "irwindale": [
    { src: "/images/places/irwindale-1.jpg", alt: "Irwindale, California", credit: cc("Shinku Hisaki at English Wikipedia", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:IrwindaleSpeedway.JPG") },
  ],
  "la-canada-flintridge": [
    { src: "/images/places/la-canada-flintridge-1.jpg", alt: "La Ca\u00f1ada Flintridge, California", credit: cc("Doc Searls from Santa Barbara, USA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:La_Ca%C3%B1ada_Flintridge_%26_the_210_Freeway.jpg") },
    { src: "/images/places/la-canada-flintridge-2.jpg", alt: "Another view of La Ca\u00f1ada Flintridge, California", credit: cc("Stickpen", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Descansogardens1.jpg") },
  ],
  "la-habra-heights": [
    { src: "/images/places/la-habra-heights-1.jpg", alt: "La Habra Heights, California", credit: cc("Sharon Mollerus", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:La_Habra_Heights.jpg") },
  ],
  "la-puente": [
    { src: "/images/places/la-puente-1.jpg", alt: "La Puente, California", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Star_Theater,_La_Puente.JPG") },
    { src: "/images/places/la-puente-3.jpg", alt: "A view of La Puente, California", credit: cc("Carol M. Highsmith", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:The_Donut_Hole_drive-through_stand_in_La_Puente_in_Los_Angeles_County,_California_15467u.jpg") },
  ],
  "la-verne": [
    { src: "/images/places/la-verne-1.jpg", alt: "La Verne, California", credit: cc("Sherry Venegas from La Verne, CA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Route_66_in_La_Verne_(3733009851).jpg") },
    { src: "/images/places/la-verne-2.jpg", alt: "Another view of La Verne, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Charles_E._Straight_House.jpg") },
  ],
  "lakewood": [
    { src: "/images/places/lakewood-1.jpg", alt: "Lakewood, California", credit: cc("Proarte", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Lakewood-City-Hall-2014.jpg") },
    { src: "/images/places/lakewood-2.jpg", alt: "Another view of Lakewood, California", credit: cc("Laurie Avocado", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:LakewoodHSLakewoodCA.jpg") },
  ],
  "lancaster": [
    { src: "/images/places/lancaster-1.jpg", alt: "Lancaster, California", credit: cc("USEPA Environmental-Protection-Agency", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:October_2012_-_Overall_Excellence_in_Smart_Growth_2012-_Lancaster,_CA,_The_BLVD_Transformation_(8634270433).jpg") },
    { src: "/images/places/lancaster-2.jpg", alt: "Another view of Lancaster, California", credit: cc("Boris D (talk · contribs)", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:California_Poppies1.jpg") },
  ],
  "lawndale": [
    { src: "/images/places/lawndale-1.jpg", alt: "Lawndale, California", credit: cc("FASTILY", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Lawndale,_California_1_2018-05-21.jpg") },
  ],
  "lomita": [
    { src: "/images/places/lomita-1.jpg", alt: "Lomita, California", credit: cc("Tracie Hall from Orange County, us", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Lomita_Railroad_Museum_building,_May_2018.jpg") },
    { src: "/images/places/lomita-2.jpg", alt: "Another view of Lomita, California", credit: cc("Lomita", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Lomita_Railroad_Museum.jpg") },
  ],
  "long-beach": [
    { src: "/images/places/long-beach-1.jpg", alt: "Long Beach, California", credit: cc("Jakesoriano23", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Aquarium_of_the_Pacific.jpg") },
    { src: "/images/places/long-beach-2.jpg", alt: "Another view of Long Beach, California", credit: cc("Terry Lucas", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Belmont_Fishing_Pier_(191455031).jpeg") },
    { src: "/images/places/long-beach-3.jpg", alt: "Another view of Long Beach, California", credit: cc("Demi Lucas", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:A_Squirrel_On_The_Path_(143026077).jpeg") },
  ],
  "lynwood": [
    { src: "/images/places/lynwood-1.jpg", alt: "Lynwood, California", credit: cc("Андрей Романенко", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:St_Paul%27s_Lutheran_Church_in_Lynwood,_California_(cropped).jpg") },
    { src: "/images/places/lynwood-2.jpg", alt: "A view of Lynwood, California", credit: cc("Андрей Романенко", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:St_Paul%27s_Lutheran_Church_in_Lynwood,_California_(cropped).jpg") },
  ],
  "malibu": [
    { src: "/images/places/malibu-1.jpg", alt: "Malibu, California", credit: cc("The original uploader was Tillman at English Wikipedia.", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:MalibuAir.jpg") },
    { src: "/images/places/malibu-2.jpg", alt: "Another view of Malibu, California", credit: cc("Սէրուժ (Serouj Ourishian)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Adamson_House.JPG") },
  ],
  "manhattan-beach": [
    { src: "/images/places/manhattan-beach-1.jpg", alt: "Manhattan Beach, California", credit: cc("Don Ramey Logan", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Manhattan_Beach_CA_pier_and_boardwalk_photo_Don_Ramey_Logan.jpg") },
    { src: "/images/places/manhattan-beach-2.jpg", alt: "Another view of Manhattan Beach, California", credit: cc("Don Ramey Logan", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Manhattan_Beach_CA_Glass_Strand_House_photo_Don_Ramey_Logan.jpg") },
    { src: "/images/places/manhattan-beach-3.jpg", alt: "Another view of Manhattan Beach, California", credit: cc("Penny Richards", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:ManhattanBeachPublicLibrary.jpg") },
  ],
  "maywood": [
    { src: "/images/places/maywood-1.jpg", alt: "Maywood, California", credit: cc("Justefrain", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:MYWDAquaticCenter.JPG") },
    { src: "/images/places/maywood-2.jpg", alt: "Another view of Maywood, California", credit: cc("justefrain", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:LAbikePathMaywood.JPG") },
  ],
  "monrovia": [
    { src: "/images/places/monrovia-1.jpg", alt: "Monrovia, California", credit: cc("David Jordan", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Monrovia_CA_San_Gabriel_Mountains_i210.JPG") },
    { src: "/images/places/monrovia-2.jpg", alt: "Another view of Monrovia, California", credit: cc("Wehwalt", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Monrhs.JPG") },
  ],
  "montebello": [
    { src: "/images/places/montebello-1.jpg", alt: "Montebello, California", credit: cc("Benoît Prieur", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Montebello_Genocide_Memorial,_July_2023_(6).jpg") },
    { src: "/images/places/montebello-2.jpg", alt: "A view of Montebello, California", credit: cc("PostalRoadTrips", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Postal_Road_Trips_-_Montebello_CA.jpg") },
  ],
  "monterey-park": [
    { src: "/images/places/monterey-park-1.jpg", alt: "Monterey Park, California", credit: cc("King of Hearts", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Monterey_Park_January_2013_002.jpg") },
    { src: "/images/places/monterey-park-2.jpg", alt: "A view of Monterey Park, California", credit: cc("Nandaro", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Monterey_Park_(2013)_01.JPG") },
  ],
  "norwalk": [
    { src: "/images/places/norwalk-1.jpg", alt: "Norwalk, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Norwalk_City_Hall,_Norwalk,_CA.jpg") },
    { src: "/images/places/norwalk-2.jpg", alt: "Another view of Norwalk, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Metropolitan_State_Hospital,_Psychiatric,_Norwalk_California.jpg") },
  ],
  "palmdale": [
    { src: "/images/places/palmdale-1.jpg", alt: "Palmdale, California", credit: cc("G-BDXH", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Palmdale,_CA.jpg") },
    { src: "/images/places/palmdale-2.jpg", alt: "Another view of Palmdale, California", credit: cc("Person-with-No Name from USA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Antelope_Valley_California_Poppy_Reserve_-_Flickr_-_JingKe888.jpg") },
  ],
  "palos-verdes-estates": [
    { src: "/images/places/palos-verdes-estates-1.jpg", alt: "Palos Verdes Estates, California", credit: cc("Abby Lanes", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Malaga_Cove_by_Abby_Lanes.jpg") },
    { src: "/images/places/palos-verdes-estates-2.jpg", alt: "Another view of Palos Verdes Estates, California", credit: cc("Palos Verdes Library District", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Malaga_Cove_Library_.jpg") },
  ],
  "pico-rivera": [
    { src: "/images/places/pico-rivera-1.jpg", alt: "Pico Rivera, California", credit: cc("Trackinfo", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:PicoRiveraCityHall.JPG") },
  ],
  "pomona": [
    { src: "/images/places/pomona-1.jpg", alt: "Pomona, California", credit: cc("kl91711", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Downtown_Pomona_04_-_panoramio.jpg") },
    { src: "/images/places/pomona-2.jpg", alt: "Another view of Pomona, California", credit: cc("Wikimedia Commons contributor", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Abraham_Lincoln_Elementary_School,_Pomona.jpg") },
    { src: "/images/places/pomona-3.jpg", alt: "Another view of Pomona, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Adobe_de_Palomares.jpg") },
  ],
  "rancho-palos-verdes": [
    { src: "/images/places/rancho-palos-verdes-1.jpg", alt: "Rancho Palos Verdes, California", credit: cc("Vulpes marcrotis", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Point_Vicente.jpg") },
    { src: "/images/places/rancho-palos-verdes-3.jpg", alt: "A view of Rancho Palos Verdes, California", credit: cc("Lizzie McVeigh", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Portuguese_Bend_in_California.jpg") },
  ],
  "redondo-beach": [
    { src: "/images/places/redondo-beach-1.jpg", alt: "Redondo Beach, California", credit: cc("Funhistory at English Wikipedia", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:RedondoBeachKingHarborSign.jpg") },
    { src: "/images/places/redondo-beach-2.jpg", alt: "A view of Redondo Beach, California", credit: cc("Penny Richards", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:RedondoBeachLibrary.jpg") },
  ],
  "rolling-hills-estates": [
    { src: "/images/places/rolling-hills-estates-1.jpg", alt: "Rolling Hills Estates, California", credit: cc("Clotee Allochuku", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Palos_Verdes_Street_Fair_%26_Music_Festival_2011.jpg") },
    { src: "/images/places/rolling-hills-estates-2.jpg", alt: "A view of Rolling Hills Estates, California", credit: cc("Clotee Allochuku", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Palos_Verdes_Street_Fair_%26_Music_Festival_2011.jpg") },
  ],
  "rosemead": [
    { src: "/images/places/rosemead-1.jpg", alt: "Rosemead, California", credit: cc("Ghostgrrrl626", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Dinsmoor_Heritage_House_and_Museum_Rosemead_California.jpg") },
  ],
  "san-dimas": [
    { src: "/images/places/san-dimas-1.jpg", alt: "San Dimas, California", credit: cc("YonderStone", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:San_Dimas_City_Hall.jpg") },
  ],
  "san-fernando": [
    { src: "/images/places/san-fernando-1.jpg", alt: "San Fernando, California", credit: cc("Cbl62 at English Wikipedia (Original text: Cbl62 (talk))", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Santa_Rosa_Catholic_Church,_San_Fernando,_CA.JPG") },
    { src: "/images/places/san-fernando-2.jpg", alt: "Another view of San Fernando, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Casa_de_Lopez_(Lopez_Adobe),_San_Fernando,_CA.JPG") },
  ],
  "san-gabriel": [
    { src: "/images/places/san-gabriel-1.jpg", alt: "San Gabriel, California", credit: cc("Wikimedia Commons contributor", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:I_Like_a_Place_with_Benches_(6315511083)_(cropped).jpg") },
    { src: "/images/places/san-gabriel-3.jpg", alt: "A view of San Gabriel, California", credit: cc("Ken Lund from Reno, Nevada, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Mission_District,_San_Gabriel,_California_(14338375537)_(cropped).jpg") },
  ],
  "san-marino": [
    { src: "/images/places/san-marino-1.jpg", alt: "San Marino, California", credit: cc("sebi ryffel from Los Angeles", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Rose_Garden_Temple_of_Love_at_Huntington_Library.jpg") },
    { src: "/images/places/san-marino-2.jpg", alt: "Another view of San Marino, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:El_Molino_Viejo_(back_side),_San_Marino.jpg") },
  ],
  "santa-clarita": [
    { src: "/images/places/santa-clarita-1.jpg", alt: "Santa Clarita, California", credit: cc("Bobak Ha'Eri", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:2012-1104-CalArts01.jpg") },
    { src: "/images/places/santa-clarita-2.jpg", alt: "Another view of Santa Clarita, California", credit: cc("Jeff Turner", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:A_Sunrise_on_Vasquez_Canyon_Road.jpg") },
  ],
  "santa-fe-springs": [
    { src: "/images/places/santa-fe-springs-1.jpg", alt: "Santa Fe Springs, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Little_Lake_Park,_Santa_Fe_Springs_CA_viewing_field.jpg") },
    { src: "/images/places/santa-fe-springs-2.jpg", alt: "Another view of Santa Fe Springs, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Looking_toward_Carmenita_District_of_Santa_Fe_Springs.jpg") },
  ],
  "sierra-madre": [
    { src: "/images/places/sierra-madre-1.jpg", alt: "Sierra Madre, California", credit: cc("Patrick Pelletier", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Sierra_Madre_Wistaria_Festival_2016_01.jpg") },
  ],
  "signal-hill": [
    { src: "/images/places/signal-hill-1.jpg", alt: "Signal Hill, California", credit: cc("Mike Greene", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:SignalHill.jpg") },
    { src: "/images/places/signal-hill-2.jpg", alt: "Another view of Signal Hill, California", credit: cc("Konrad Summers", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:CHL_580_-_Well_%22Alamitos_1%22.jpg") },
  ],
  "south-gate": [
    { src: "/images/places/south-gate-1.jpg", alt: "South Gate, California", credit: cc("Thomson200", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:California_Avenue_@_Dr._Glenn_T._Seaborg_Way,_South_Gate_CA_Nov_2026_2.jpg") },
  ],
  "south-pasadena": [
    { src: "/images/places/south-pasadena-1.jpg", alt: "South Pasadena, California", credit: cc("Wehwalt", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:South_Pasadena_Middle_School_(28_July_2009)_(cropped).jpg") },
    { src: "/images/places/south-pasadena-2.jpg", alt: "Another view of South Pasadena, California", credit: cc("Patrick Pelletier", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Adobe_Flores_2014_01.jpg") },
  ],
  "temple-city": [
    { src: "/images/places/temple-city-1.jpg", alt: "Temple City, California", credit: cc("Deusexes", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Temple_City_Park.jpg") },
  ],
  "torrance": [
    { src: "/images/places/torrance-1.jpg", alt: "Torrance, California", credit: cc("Thurifer", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Torrance_CA_City_Hall.jpg") },
    { src: "/images/places/torrance-2.jpg", alt: "Another view of Torrance, California", credit: cc("Bobak Ha'Eri", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:2010-1101-FernAveSchool_(cropped).jpg") },
  ],
  "vernon": [
    { src: "/images/places/vernon-1.jpg", alt: "Vernon, California", credit: cc("formulanone", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:VernonCA-IndustrialWarehouseArea_(35948285755).jpg") },
    { src: "/images/places/vernon-2.jpg", alt: "A view of Vernon, California", credit: cc("RightCowLeftCoast", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Battle_of_La_Mesa_-_7.jpg") },
  ],
  "walnut": [
    { src: "/images/places/walnut-1.jpg", alt: "Walnut, California", credit: cc("sdb_86", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Mt._Sac_Valley_Pan.jpg") },
  ],
  "west-covina": [
    { src: "/images/places/west-covina-1.jpg", alt: "West Covina, California", credit: cc("ASDFGH", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:West_Covina_Civic_Center.jpg") },
  ],
  "west-hollywood": [
    { src: "/images/places/west-hollywood-1.jpg", alt: "West Hollywood, California", credit: cc("MikeJiroch", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Sunset_Tower,_8358_Sunset_Blvd._West_Hollywood_2383.jpg") },
    { src: "/images/places/west-hollywood-2.jpg", alt: "Another view of West Hollywood, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Hacienda_Arms_(Piazza_del_Sol),_West_Hollywood.JPG") },
    { src: "/images/places/west-hollywood-3.jpg", alt: "Another view of West Hollywood, California", credit: cc("User:Alf.laylah.wa.laylah", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:2014.03.29.west.hollywood.elementary.school.970.n.hammond.st.90069.jpg") },
  ],
  "whittier": [
    { src: "/images/places/whittier-1.jpg", alt: "Whittier, California", credit: cc("Northwalker", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Greenleaf_Street_in_Whittier_California.jpg") },
    { src: "/images/places/whittier-3.jpg", alt: "A view of Whittier, California", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Frieze_at_Lou_Henry_Hoover_School,_Whittier.JPG") },
  ],
  "brentwood": [
    { src: "/images/places/brentwood-1.jpg", alt: "Brentwood, California", credit: cc("Simon Cobb", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Barrington_Recreation_Center.jpg") },
    { src: "/images/places/brentwood-2.jpg", alt: "Another view of Brentwood, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Brentwood_Country_Mart_-_2024_December_01.jpg") },
    { src: "/images/places/brentwood-3.jpg", alt: "Another view of Brentwood, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Brentwood_School,_Brentwood,_Los_Angeles,_California_-_2024_December_01.jpg") },
  ],
  "century-city": [
    { src: "/images/places/century-city-1.jpg", alt: "Century City, California", credit: cc("Basil D Soufi", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Century_City_Towers.jpg") },
    { src: "/images/places/century-city-2.jpg", alt: "Another view of Century City, California", credit: cc("No machine-readable author provided. Shkirenko assumed (based on copyr", "CC BY-SA 2.5", "https://creativecommons.org/licenses/by-sa/2.5", "https://commons.wikimedia.org/wiki/File:Century_City_2006-02-19.jpg") },
    { src: "/images/places/century-city-3.jpg", alt: "Another view of Century City, California", credit: cc("Bobak Ha'Eri", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:2009-0727-CA-CenturyCity.jpg") },
  ],
  "fairfax": [
    { src: "/images/places/fairfax-1.jpg", alt: "Fairfax, California", credit: cc("Downtowngal", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:99_Cents_Ony_store_Fairfax_6th.jpg") },
    { src: "/images/places/fairfax-2.jpg", alt: "Another view of Fairfax, California", credit: cc("Shesmax", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Beverly_Fairfax._2022-03-04_12-20-54_(cropped).jpg") },
  ],
  "hollywood": [
    { src: "/images/places/hollywood-1.jpg", alt: "Hollywood, California", credit: cc("Michael E. Arth", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:View_from_behind_Hollywood_Sign_overlooking_LA.jpg") },
    { src: "/images/places/hollywood-2.jpg", alt: "Another view of Hollywood, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Blessed_Sacrament_School,_Hollywood.JPG") },
    { src: "/images/places/hollywood-3.jpg", alt: "Another view of Hollywood, California", credit: cc("Mateusz Kudła", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Aleja_Gwiazd_w_Hollywood_84.JPG") },
  ],
  "mar-vista": [
    { src: "/images/places/mar-vista-1.jpg", alt: "Mar Vista, California", credit: cc("User:Alf.laylah.wa.laylah", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:2014.04.05,_Mark_Twain_Middle_School,_in_Mar_Vista,_Los_Angeles.jpg") },
    { src: "/images/places/mar-vista-2.jpg", alt: "Another view of Mar Vista, California", credit: cc("Phatblackmama", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Mar_Vista.jpg") },
  ],
  "marina-del-rey": [
    { src: "/images/places/marina-del-rey-1.jpg", alt: "Marina del Rey, California", credit: cc("Alexander Migl", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Marina_del_Rey_P4070297.jpg") },
    { src: "/images/places/marina-del-rey-2.jpg", alt: "Another view of Marina del Rey, California", credit: cc("Wikimedia Commons contributor", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Marina_Del_Rey_Looking_South.jpg") },
    { src: "/images/places/marina-del-rey-3.jpg", alt: "Another view of Marina del Rey, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Marina_Del_Rey_WaterBus.jpg") },
  ],
  "pacific-palisades": [
    { src: "/images/places/pacific-palisades-1.jpg", alt: "Pacific Palisades, California", credit: cc("Don Ramey Logan", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Pacific_Palisades_Photo_Don_Ramey_Logan.jpg") },
    { src: "/images/places/pacific-palisades-2.jpg", alt: "Another view of Pacific Palisades, California", credit: cc("Mirkomlux", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:200729_Thomas_Mann_House_ml.jpg") },
  ],
  "playa-del-rey": [
    { src: "/images/places/playa-del-rey-1.jpg", alt: "Playa del Rey, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Playa_Del_Rey_Los_Angeles_batch_2023_March_06.jpg") },
    { src: "/images/places/playa-del-rey-2.jpg", alt: "Another view of Playa del Rey, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Dickinson_Gillespie_building_Playa_Del_Rey_view_002_(cropped).jpg") },
    { src: "/images/places/playa-del-rey-3.jpg", alt: "Another view of Playa del Rey, California", credit: cc("Mike Izzo", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Breakers_on_The_Shore_at_Playa_del_Rey.jpg") },
  ],
  "venice": [
    { src: "/images/places/venice-1.jpg", alt: "Venice, California", credit: cc("DanielMichaelPerry", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Ocean_Front_Walk,_Venice_LA.jpg") },
    { src: "/images/places/venice-2.jpg", alt: "Another view of Venice, California", credit: cc("Bobak Ha'Eri", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:052607-006-Chiat-Day.jpg") },
  ],
  "westwood": [
    { src: "/images/places/westwood-1.jpg", alt: "Westwood, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Looking_Up_Westwood_Blvd._from_Westside_Pavillion.JPG") },
    { src: "/images/places/westwood-2.jpg", alt: "Another view of Westwood, California", credit: cc("Karen from I live in Worcester (UK) and work in Birmingham (UK) and wh", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Bruin_Theatre,_Westwood,_Los_Angeles,_CA_,_at_night.jpg") },
    { src: "/images/places/westwood-3.jpg", alt: "Another view of Westwood, California", credit: cc("Leahcim506 at English Wikipedia", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Gayley_and_Leconte.jpg") },
  ],
  "atwater-village": [
    { src: "/images/places/atwater-village-1.jpg", alt: "Atwater Village, California", credit: cc("Phatblackmama", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:AtwaterVillageSign.jpg") },
    { src: "/images/places/atwater-village-2.jpg", alt: "A view of Atwater Village, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Cristo_Rey_Catholic_Church,_Los_Angeles,_CA.JPG") },
  ],
  "eagle-rock": [
    { src: "/images/places/eagle-rock-1.jpg", alt: "Eagle Rock, California", credit: cc("Dreamyshade", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Eagle_Rock_Women%27s_Christian_Temperence_Union_Home.JPG") },
    { src: "/images/places/eagle-rock-2.jpg", alt: "Another view of Eagle Rock, California", credit: cc("Doncram", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:2007September_formerEagleRockBranchLibrary.jpg") },
    { src: "/images/places/eagle-rock-3.jpg", alt: "Another view of Eagle Rock, California", credit: cc("Vahe Martirosyan from Glendale, CA, USA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Eagle_Rock,_St._Dominic_Catholic_Church,_2016.05.13_(01)_(29376727885).jpg") },
  ],
  "highland-park": [
    { src: "/images/places/highland-park-1.jpg", alt: "Highland Park, California", credit: cc("Downtowngal", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Arroyo_Seco_Bank_building_(cropped).jpg") },
    { src: "/images/places/highland-park-2.jpg", alt: "Another view of Highland Park, California", credit: cc("Camiloarenivar", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Aerial_view_of_HIghland_Park.jpg") },
  ],
  "harbor-gateway": [
    { src: "/images/places/harbor-gateway-1.jpg", alt: "Harbor Gateway, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Gardena_High_School_2024_Feb.jpg") },
    { src: "/images/places/harbor-gateway-2.jpg", alt: "Another view of Harbor Gateway, California", credit: cc("METRO96", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Artesia_Transit_Center_%26_Metro_Silver_Line-_Picture_10.JPG") },
  ],
  "san-pedro": [
    { src: "/images/places/san-pedro-1.jpg", alt: "San Pedro, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Harbor_View_House_(San_Pedro,_CA).jpg") },
    { src: "/images/places/san-pedro-2.jpg", alt: "Another view of San Pedro, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Cabrillo_Beach_Bathouse_(San_Pedro,_CA).jpg") },
    { src: "/images/places/san-pedro-3.jpg", alt: "Another view of San Pedro, California", credit: cc("National Marine Sanctuaries", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:CINMS_-_Tomol_Crossing_Sunrise_.jpg") },
  ],
  "wilmington": [
    { src: "/images/places/wilmington-1.jpg", alt: "Wilmington, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:SS._Peter_and_Paul%27s_Catholic_Church,_Wilmington,_California.JPG") },
    { src: "/images/places/wilmington-2.jpg", alt: "Another view of Wilmington, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Banning_House,_Wilmington,_California_(cropped).jpg") },
  ],
  "north-hollywood": [
    { src: "/images/places/north-hollywood-1.jpg", alt: "North Hollywood, California", credit: cc("Junkyardsparkle", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:El_Portal_Theater,_North_Hollywood_2014-11-18_(cropped).jpg") },
    { src: "/images/places/north-hollywood-2.jpg", alt: "Another view of North Hollywood, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:East_Valley_High_School_North_Hollywood_2016-03-20.jpg") },
  ],
  "studio-city": [
    { src: "/images/places/studio-city-1.jpg", alt: "Studio City, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Studio_City_2024_Feb_01.jpg") },
  ],
  "sun-valley": [
    { src: "/images/places/sun-valley-1.jpg", alt: "Sun Valley, California", credit: cc("Floyd B. Bariscale from Los Angeles, California", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Stonehurst_Recreation_Center_Building.jpg") },
    { src: "/images/places/sun-valley-2.jpg", alt: "Another view of Sun Valley, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:LA-HCM_644_Stone_House_8642_Sunland_Blvd_(2014).jpg") },
  ],
  "pacoima": [
    { src: "/images/places/pacoima-1.jpg", alt: "Pacoima, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Guardian_Angel_Catholic_Church,_Pacoima,_California.JPG") },
    { src: "/images/places/pacoima-2.jpg", alt: "Another view of Pacoima, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Mary_Immaculate_Catholic_Church,_Pacoima,_CA.JPG") },
  ],
  "sylmar": [
    { src: "/images/places/sylmar-1.jpg", alt: "Sylmar, California", credit: cc("TKirby at English Wikipedia", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Sylmar.JPG") },
  ],
  "granada-hills": [
    { src: "/images/places/granada-hills-1.jpg", alt: "Granada Hills, California", credit: cc("Jdaskew", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Granada_Hills_CA_2010.jpg") },
    { src: "/images/places/granada-hills-2.jpg", alt: "Another view of Granada Hills, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Cedrus_deodara_along_White_Oak_Ave_at_Tribune_St_in_Granada_Hills_2014.jpg") },
    { src: "/images/places/granada-hills-3.jpg", alt: "Another view of Granada Hills, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Eichler_Homes_-_Foster_Residence,_Granada_Hills.jpg") },
  ],
  "west-hills": [
    { src: "/images/places/west-hills-1.jpg", alt: "West Hills, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Canoga_Mission_Gallery.jpg") },
    { src: "/images/places/west-hills-3.jpg", alt: "A view of West Hills, California", credit: cc("Los Angeles", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Orcutt_Ranch_gate.jpg") },
  ],
  "woodland-hills": [
    { src: "/images/places/woodland-hills-1.jpg", alt: "Woodland Hills, California", credit: cc("Oakshade at en.wikipedia", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Woodland_Hills_vista.jpg") },
    { src: "/images/places/woodland-hills-2.jpg", alt: "Another view of Woodland Hills, California", credit: cc("Cbl62 (talk)", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Taft_High_School_Woodland_Hills.JPG") },
  ],
  "ladera-heights": [
    { src: "/images/places/ladera-heights-1.jpg", alt: "Ladera Heights, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Ladera_Heights_neighborhood_sign.jpg") },
    { src: "/images/places/ladera-heights-2.jpg", alt: "Another view of Ladera Heights, California", credit: cc("Downtowngal", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Slauson_Ave_panoramic_from_Shenandoah.jpg") },
  ],
  "lennox": [
    { src: "/images/places/lennox-1.jpg", alt: "Lennox, California", credit: cc("Pi.1415926535", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Aerial_view_of_Hawthorne_Boulevard_in_Lennox,_April_2024.JPG") },
    { src: "/images/places/lennox-2.jpg", alt: "Another view of Lennox, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Lennox_CA_in_Los_Angeles_County_03.jpg") },
  ],
  "east-los-angeles": [
    { src: "/images/places/east-los-angeles-1.jpg", alt: "East Los Angeles, California", credit: cc("GTD Aquitaine", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:East_LA_Civic_Center_Station.jpg") },
    { src: "/images/places/east-los-angeles-2.jpg", alt: "Another view of East Los Angeles, California", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Old_Theater,_5190_Whittier_Blvd.,_Los_Angeles.JPG") },
    { src: "/images/places/east-los-angeles-3.jpg", alt: "Another view of East Los Angeles, California", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Our_Lady_of_Solitude_Catholic_Church,_Los_Angeles.JPG") },
  ],
  "walnut-park": [
    { src: "/images/places/walnut-park-1.jpg", alt: "Walnut Park, California", credit: cc("Pi.1415926535", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Aerial_view_of_houses_in_Walnut_Park,_Los_Angeles,_April_2024.JPG") },
  ],
  "willowbrook": [
    { src: "/images/places/willowbrook-1.jpg", alt: "Willowbrook, California", credit: cc("Jeffrey Beall", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Green_line_platform_at_Willowbrook_(Los_Angeles_Metro_station).JPG") },
  ],
  "two-harbors": [
    { src: "/images/places/two-harbors-1.jpg", alt: "Two Harbors, California", credit: cc("Don Ramey Logan", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:Two_Harbors_Catalina_Island_copy_by_Don_Ramey_Logan.jpg") },
    { src: "/images/places/two-harbors-2.jpg", alt: "Another view of Two Harbors, California", credit: cc("Doc Searls from Santa Barbara, USA", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Two_Harbors_Isthmus,_Santa_Catalina_Island.jpg") },
  ],
  "rowland-heights": [
    { src: "/images/places/rowland-heights-1.jpg", alt: "Rowland Heights, California", credit: cc("Victorrocha", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Rowland_education_district.jpg") },
    { src: "/images/places/rowland-heights-2.jpg", alt: "Another view of Rowland Heights, California", credit: cc("Victorrocha", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Colima_Nogales.jpg") },
  ],
  "la-crescenta-montrose": [
    { src: "/images/places/la-crescenta-montrose-1.jpg", alt: "La Crescenta-Montrose, California", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:City_of_Glendale_Montrose-Crescenta_Branch_Library_03.jpg") },
  ],
  "altadena": [
    { src: "/images/places/altadena-1.jpg", alt: "Altadena, California", credit: cc("Weedwhacker128", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Lake_Avenue_Altadena.jpg") },
    { src: "/images/places/altadena-2.jpg", alt: "Another view of Altadena, California", credit: cc("Geographer", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5", "https://commons.wikimedia.org/wiki/File:Christmas_Tree_Lane.jpg") },
  ],
  "valencia": [
    { src: "/images/places/valencia-1.jpg", alt: "Valencia, California", credit: cc("Coolcaesar at English Wikipedia", "CC BY-SA 3.0", "http://creativecommons.org/licenses/by-sa/3.0/", "https://commons.wikimedia.org/wiki/File:Paseo_on_Newhall_Ranch_Road.jpg") },
  ],
  "stevenson-ranch": [
    { src: "/images/places/stevenson-ranch-1.jpg", alt: "Stevenson Ranch, California", credit: cc("Sparrowman980", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Stevenson_Ranch_Fountain_2.JPG") },
    { src: "/images/places/stevenson-ranch-2.jpg", alt: "Another view of Stevenson Ranch, California", credit: cc("JPxG", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Stevenson_Ranch_to_the_left_of_I-5_northbound.JPG") },
  ],
  "castaic": [
    { src: "/images/places/castaic-1.jpg", alt: "Castaic, California", credit: cc("Jamesb01 (talk) (Uploads)", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Castaic_dam_50.jpg") },
  ],
  "acton": [
    { src: "/images/places/acton-1.jpg", alt: "Acton, California", credit: cc("Chevy111", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Acton_at_dawn_2014.jpg") },
  ],
  "lake-los-angeles": [
    { src: "/images/places/lake-los-angeles-1.jpg", alt: "Lake Los Angeles, California", credit: cc("Junkyardsparkle", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Club_Ed_from_northwest_2016-12-10.jpg") },
  ],
  "casmalia": [
    { src: "/images/places/casmalia-1.jpg", alt: "Casmalia, California", credit: cc("Missvain", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:Casmalia_-_September_2023_-_Sarah_Stierch.jpg") },
  ],
  "lake-cachuma": [
    { src: "/images/places/lake-cachuma-1.jpg", alt: "Lake Cachuma area, California", credit: cc("Py4nf", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Lake_cachuma_1994.jpg") },
    { src: "/images/places/lake-cachuma-2.jpg", alt: "Another view of Lake Cachuma area, California", credit: cc("John Wiley User:Jw4nvc - Santa Barbara, California", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Aerial-BradburyDam.jpg") },
  ],
  "oak-view": [
    { src: "/images/places/oak-view-1.jpg", alt: "Oak View, California", credit: cc("Mountain Mike Johans…", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Oak_View,_CA,_USA_-_panoramio.jpg") },
    { src: "/images/places/oak-view-3.jpg", alt: "A view of Oak View, California", credit: cc("Mountain Mike Johans…", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Oak_View,_CA,_USA_-_panoramio.jpg") },
  ],
  "channel-islands-beach": [
    { src: "/images/places/channel-islands-beach-1.jpg", alt: "Channel Islands Beach, California", credit: cc("Sergei Gussev", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Channel_Islands,_Oxnard,_CA_93035,_USA_-_panoramio_-_Sergei_Gussev_(1).jpg") },
    { src: "/images/places/channel-islands-beach-2.jpg", alt: "Another view of Channel Islands Beach, California", credit: cc("Fettlemap", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:CI-Harbor-scene.jpg") },
    { src: "/images/places/channel-islands-beach-3.jpg", alt: "Another view of Channel Islands Beach, California", credit: cc("Sergei Gussev", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Channel_Islands,_Oxnard,_CA_93035,_USA_-_panoramio_-_Sergei_Gussev_(2).jpg") },
  ],
  "buellton": [
    { src: "/images/places/buellton-1.jpg", alt: "Buellton, California", credit: cc("Thomas Camargo", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Buellton,_CA,_USA_-_panoramio_(1).jpg") },
    { src: "/images/places/buellton-2.jpg", alt: "Another view of Buellton, California", credit: cc("Thomas Camargo", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Buellton,_CA,_USA_-_panoramio_(6).jpg") },
    { src: "/images/places/buellton-3.jpg", alt: "Another view of Buellton, California", credit: cc("Damian Gadal", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:Oaks_and_Hills_(4947247136).jpg") },
  ],
  "westlake-village": [
    { src: "/images/places/westlake-village-1.jpg", alt: "Westlake Village, California", credit: cc("Seanydelight", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Westlake_Village_from_Sandstone_Peak.jpg") },
    { src: "/images/places/westlake-village-2.jpg", alt: "Another view of Westlake Village, California", credit: cc("Rostom Aghanian", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Westlake_Village_CA_Civic_Center.jpg") },
    { src: "/images/places/westlake-village-3.jpg", alt: "Another view of Westlake Village, California", credit: cc("Niceley", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Green-rolling-hills-behind-offices-of-American-Luxury-Limousine-in-Westlake_Village.jpg") },
  ],
  "downey": [
    { src: "/images/places/downey-1.jpg", alt: "Downey, California", credit: cc("peter boy12qq12", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Downey,_CA,_USA_-_panoramio_(2).jpg") },
    { src: "/images/places/downey-2.jpg", alt: "Another view of Downey, California", credit: cc("peter boy12qq12", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Downey,_CA,_USA_-_panoramio_(4).jpg") },
  ],
  "la-mirada": [
    { src: "/images/places/la-mirada-1.jpg", alt: "La Mirada, California", credit: cc("Dwarfroe", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Neff_Historic_House_La_Mirada_01.jpg") },
    { src: "/images/places/la-mirada-2.jpg", alt: "Another view of La Mirada, California", credit: cc("Dwarfroe", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Neff_Historic_House_La_Mirada_02.jpg") },
    { src: "/images/places/la-mirada-3.jpg", alt: "Another view of La Mirada, California", credit: cc("Brendon Connelly", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Biola_bells.jpg") },
  ],
  "paramount": [
    { src: "/images/places/paramount-1.jpg", alt: "Paramount, California", credit: cc("peter boy12qq12", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Paramount,_CA,_USA_-_panoramio.jpg") },
    { src: "/images/places/paramount-2.jpg", alt: "A view of Paramount, California", credit: cc("Ken Lund from Reno, Nevada, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Rosecrans_Avenue,_Gardena,_California_(6027121998).jpg") },
  ],
  "westchester": [
    { src: "/images/places/westchester-1.jpg", alt: "Westchester, California", credit: cc("Bill Abbott", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:0745_Westchester_shopping_district_along_Sepulveda_Blvd_North_of_LAX_DSC_0745_(49104179326).jpg") },
    { src: "/images/places/westchester-2.jpg", alt: "Another view of Westchester, California", credit: cc("Bill Abbott", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:0746_Westchester_parking_lots_1_block_East_from_Sepulveda_Boulevard_DSC_0746_(2)_(49103669418).jpg") },
  ],
  "toluca-lake": [
    { src: "/images/places/toluca-lake-1.jpg", alt: "Toluca Lake, California", credit: cc("Sony 1992", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Los_Angeles_CA_20190605_(24).jpg") },
    { src: "/images/places/toluca-lake-2.jpg", alt: "Another view of Toluca Lake, California", credit: cc("Daniel E. Romero", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Toluca_lake.JPG") },
  ],
  "canyon-country": [
    { src: "/images/places/canyon-country-1.jpg", alt: "Canyon Country, California", credit: cc("Ponderosapine210", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Canyon_Country,_Santa_Clarita.jpg") },
    { src: "/images/places/canyon-country-2.jpg", alt: "Another view of Canyon Country, California", credit: cc("Ponderosapine210", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Canyon_Country_homes.jpg") },
    { src: "/images/places/canyon-country-3.jpg", alt: "Another view of Canyon Country, California", credit: cc("Jeffrey Beall", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:CanyonCountry.JPG") },
  ],
  "littlerock": [
    { src: "/images/places/littlerock-1.jpg", alt: "Littlerock, California", credit: cc("Chris English", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:2013,_When_Fruit_Stands_Grow_Up_-_panoramio_(2).jpg") },
    { src: "/images/places/littlerock-2.jpg", alt: "Another view of Littlerock, California", credit: cc("Chris English", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:2013,_When_Fruit_Stands_Grow_Up_-_panoramio_(1).jpg") },
  ],
  "glendora": [
    { src: "/images/places/glendora-1.jpg", alt: "Glendora, California", credit: cc("InSapphoWeTrust from Los Angeles, California, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Glendora,_California_(7134837923).jpg") },
    { src: "/images/places/glendora-2.jpg", alt: "A view of Glendora, California", credit: cc("InSapphoWeTrust from Los Angeles, California, USA", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Glendora,_California_(7134837923).jpg") },
  ],
  "topanga": [
    { src: "/images/places/topanga-1.jpg", alt: "Topanga, California", credit: cc("Dougtone", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:California_State_Highway_27_-_11385944355.jpg") },
  ],
  "hacienda-heights": [
    { src: "/images/places/hacienda-heights-1.jpg", alt: "Hacienda Heights, California", credit: cc("PLawrence99cx", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Hsi_Lai_Temple_Hacienda_Heights,_CA,_USA.JPG") },
    { src: "/images/places/hacienda-heights-2.jpg", alt: "A view of Hacienda Heights, California", credit: cc("PLawrence99cx", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Hsi_Lai_Temple_Hacienda_Heights,_CA,_USA.JPG") },
  ],
  "val-verde": [
    { src: "/images/places/val-verde-1.jpg", alt: "Val Verde, California", credit: cc("Ponderosapine210", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Val_Verde,_California.jpg") },
    { src: "/images/places/val-verde-2.jpg", alt: "A view of Val Verde, California", credit: cc("Ponderosapine210", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Val_Verde,_California.jpg") },
  ],
  "harbor-city": [
    { src: "/images/places/harbor-city-1.jpg", alt: "Harbor City, California", credit: cc("Tequask", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Harbor_Lake_-_Harbor_City,_California.jpg") },
  ],
  "mira-monte": [
    { src: "/images/places/ojai-2.jpg", alt: "Ojai, near Mira Monte", credit: cc("Ken Lund", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Ojai,_California_(12).jpg") },
  ],
  "bell-canyon": [
    { src: "/images/places/west-hills-2.jpg", alt: "West Hills, near Bell Canyon", credit: cc("Antarctic96", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Castle_Peak_1978.jpg") },
  ],
  "santa-rosa-valley": [
    { src: "/images/places/camarillo-2.jpg", alt: "Camarillo, near Santa Rosa Valley", credit: cc("Stephen Schafer", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:CSUCI-camarillo_state_hospital_bell_tower-schafphoto.jpg") },
  ],
  "mission-hills": [
    { src: "/images/places/lompoc-2.jpg", alt: "Lompoc, near Mission Hills", credit: cc("John Murphy", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Jalama_Beach_(6724198945)_(2)_(cropped).jpg") },
  ],
  "toro-canyon": [
    { src: "/images/places/carpinteria-2.jpg", alt: "Carpinteria, near Toro Canyon", credit: cc("Tom Ipri", "CC BY-SA 2.0", "https://creativecommons.org/licenses/by-sa/2.0", "https://commons.wikimedia.org/wiki/File:Carpinteria15_(4597615086).jpg") },
  ],
  "rolling-hills": [
    { src: "/images/places/rancho-palos-verdes-2.jpg", alt: "Rancho Palos Verdes, near Rolling Hills", credit: cc("Dlcamp1928", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Peninsula_Center_Library.jpg") },
  ],
  "el-monte": [
    { src: "/images/places/arcadia-2.jpg", alt: "Arcadia, near El Monte", credit: cc("Esun", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5", "https://commons.wikimedia.org/wiki/File:Arcadia_Peahen_1.jpg") },
  ],
  "south-el-monte": [
    { src: "/images/places/san-gabriel-2.jpg", alt: "San Gabriel, near South El Monte", credit: cc("Omgletmejoin Uploaded by Omgletmejoin at en.wikipedia", "Public domain", undefined, "https://commons.wikimedia.org/wiki/File:Gabrielino_High_School_Media_Center.JPG") },
    { src: "/images/places/south-el-monte-1.jpg", alt: "A view of San Gabriel, California", credit: cc("Z3lvs", "CC0", "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:San_Gabriel_River_from_Peck_Road_Bridge,_South_El_Monte_%26_Industry,_California.jpg") },
  ],
  "rancho-dominguez": [
    { src: "/images/places/carson-2.jpg", alt: "Carson, near Rancho Dominguez", credit: cc("Jengod", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Carson_branch_Los_Angeles_County_Library_151_E_Carson_St_-_Feb_2024.jpg") },
  ],
  "south-whittier": [
    { src: "/images/places/whittier-2.jpg", alt: "Whittier, near South Whittier", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:C.W._Harvey_Home,_Whittier.JPG") },
  ],
  "east-san-gabriel": [
    { src: "/images/places/san-marino-3.jpg", alt: "San Marino, near East San Gabriel", credit: cc("Mfield, Matthew Field, http://www.photography.mattfield.com", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:Huntington_art_gallery_at_huntington_library_california_(cropped).jpg") },
  ],
  "tujunga": [
    { src: "/images/places/la-canada-flintridge-3.jpg", alt: "La Cañada Flintridge, near Tujunga", credit: cc("Saintrain", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:La_Canada_Flintridge_skyline.jpg") },
  ],
  "charter-oak": [
    { src: "/images/places/san-dimas-2.jpg", alt: "San Dimas, near Charter Oak", credit: cc("Ron Reiring", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0", "https://commons.wikimedia.org/wiki/File:MetroLink_San_Dimas.jpg") },
  ],
  "valinda": [
    { src: "/images/places/la-puente-2.jpg", alt: "La Puente, near Valinda", credit: cc("Los Angeles", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:La_Puente_Valley_Women%27s_Club.JPG") },
  ],
  "west-puente-valley": [
    { src: "/images/places/industry-2.jpg", alt: "City of Industry, near West Puente Valley", credit: cc("peter boy12qq12", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:City_of_Industry,_CA,_USA_-_panoramio_(6).jpg") },
  ],
  "newhall": [
    { src: "/images/places/santa-clarita-3.jpg", alt: "Santa Clarita, near Newhall", credit: cc("Mrrxx", "CC BY-SA 2.5", "https://creativecommons.org/licenses/by-sa/2.5", "https://commons.wikimedia.org/wiki/File:Fountain_in_front_of_the_Edwards_Theater,_at_Towncenter_and_Theater_Drives_in_Santa_Clarita_%E2%80%94_Los_Angeles_County,_year_2000.jpg") },
    { src: "/images/places/newhall-1.jpg", alt: "A view of Santa Clarita, California", credit: cc("GMCOLVIN", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0", "https://commons.wikimedia.org/wiki/File:1956_Studebaker_Flight_Hawk.JPG") },
  ],
  "quartz-hill": [
    { src: "/images/places/lancaster-3.jpg", alt: "Lancaster, near Quartz Hill", credit: cc("Alan Radecki", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5", "https://commons.wikimedia.org/wiki/File:Clear_channel_stadium-070125-01.jpg") },
  ],
  "casitas-springs": [
    { src: "/images/places/oak-view-2.jpg", alt: "Oak View, near Casitas Springs", credit: cc("Mountain Mike Johans…", "CC BY 3.0", "https://creativecommons.org/licenses/by/3.0", "https://commons.wikimedia.org/wiki/File:Oak_View,_CA,_USA_-_panoramio_(1).jpg") },
  ],
  "ventucopa": [
    { src: "/images/places/new-cuyama-2.jpg", alt: "New Cuyama, near Ventucopa", credit: cc("MikeGogulski", "CC BY 2.5", "https://creativecommons.org/licenses/by/2.5", "https://commons.wikimedia.org/wiki/File:US-CA,_New_cuyama.jpg") },
  ],
};
