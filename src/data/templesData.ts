export interface Temple {
  id: string;
  name: string;
  location: string;
  description: string;
  detailedInfo: string;
  image: string;
  visitCount: number;
  deity: string;
  significance: string;
  category: string;
}

export const templesData: Temple[] = [
  {
    id: '1',
    name: 'Kashi Vishwanath Temple',
    location: 'Varanasi, Uttar Pradesh',
    description: 'One of the 12 Jyotirlingas of Shiva, symbol of liberation (Moksha).',
    detailedInfo: 'The Kashi Vishwanath Temple is one of the most sacred temples dedicated to Lord Shiva and is one of the twelve Jyotirlingas. Located in Varanasi, the spiritual capital of India, this temple has been a center of faith and devotion for thousands of years. The temple stands on the western bank of the holy river Ganga. The main deity is known as Vishwanath, meaning "Ruler of the Universe." It is believed that a single darshan of the Jyotirlinga can liberate devotees from the cycle of birth and death. The temple has been destroyed and rebuilt several times throughout history, with the current structure built by Maharani Ahilya Bai Holkar of Indore in 1780. The golden spires were added by Maharaja Ranjit Singh in 1839.',
    image: 'https://production-instaastro-blog-media.s3.ap-south-1.amazonaws.com/old-uploads/2022/04/feature-image-kashi-vishwanath-1000x500.jpg',
    visitCount: 2341,
    deity: 'Lord Shiva',
    significance: 'One of the 12 Jyotirlingas, symbol of liberation',
    category: 'Jyotirlinga'
  },
  {
    id: '2',
    name: 'Somnath Temple',
    location: 'Somnath, Gujarat',
    description: 'First Jyotirlinga, rebuilt many times, symbol of faith and resilience.',
    detailedInfo: 'The Somnath Temple is the first among the twelve Jyotirlinga shrines of Shiva and holds immense significance in Hindu tradition. Located in Prabhas Patan near Veraval in Gujarat, this temple has been destroyed and reconstructed multiple times throughout history, making it a symbol of resilience and eternal faith. The temple has been mentioned in ancient texts like the Rig Veda and Skanda Purana. According to legend, the Moon God (Soma) built the original temple in gold, followed by Ravana in silver, Krishna in wood, and King Bhimdev in stone. The current temple was reconstructed in the Chalukya style and completed in 1951. The temple faces the Arabian Sea and is believed to be the place where Lord Krishna left his earthly body.',
    image: 'https://tse4.mm.bing.net/th/id/OIP.Pe3WwpNMwg0O2-W9mrLxEQHaFj?rs=1&pid=ImgDetMain&o=7&rm=3',
    visitCount: 1654,
    deity: 'Lord Shiva',
    significance: 'First Jyotirlinga, symbol of faith and resilience',
    category: 'Jyotirlinga'
  },
  {
    id: '3',
    name: 'Kedarnath Temple',
    location: 'Kedarnath, Uttarakhand',
    description: 'High in the Himalayas, dedicated to Lord Shiva, part of Char Dham.',
    detailedInfo: 'Kedarnath Temple is one of the most revered temples dedicated to Lord Shiva, situated at an altitude of 3,583 meters in the Garhwal Himalayas. It is one of the twelve Jyotirlingas and part of the sacred Char Dham pilgrimage. The temple is believed to be over 1000 years old and was built by the Pandavas. According to legend, after the Kurukshetra war, the Pandavas sought Lord Shiva\'s blessings for redemption. Shiva, avoiding them, took the form of a bull and hid in Kedarnath. When discovered, he dived into the ground, leaving behind his hump, which is worshipped as the Kedarnath lingam. The temple remains closed for six months due to extreme weather conditions and opens only from April to November. The journey requires a 16 km trek from Gaurikund.',
    image: 'https://wallpapers.com/images/hd/kedarnath-ancient-temple-4k-oorgzw76gzywtw9j.jpg',
    visitCount: 1876,
    deity: 'Lord Shiva',
    significance: 'Char Dham pilgrimage site and Jyotirlinga',
    category: 'Char Dham'
  },
  {
    id: '4',
    name: 'Badrinath Temple',
    location: 'Badrinath, Uttarakhand',
    description: 'Dedicated to Lord Vishnu, major Char Dham pilgrimage site.',
    detailedInfo: 'Badrinath Temple is one of the most important pilgrimage sites dedicated to Lord Vishnu, located in the town of Badrinath in Uttarakhand. Situated at an altitude of 3,300 meters, it is one of the Char Dham pilgrimage sites and one of the 108 Divya Desams. The temple is dedicated to Badrinath, a form of Vishnu. According to Hindu scriptures, the temple was established by Adi Shankaracharya in the 8th century. The main deity is a black stone statue of Lord Vishnu in a meditative pose. The temple is surrounded by the Nar and Narayan mountain ranges and the Alaknanda River flows nearby. The temple remains closed for six months during winter due to heavy snowfall. The hot springs at Tapt Kund are believed to have medicinal properties.',
    image: 'https://i.pinimg.com/originals/b5/01/bf/b501bf67da7030808b96886bc05d860d.jpg',
    visitCount: 1543,
    deity: 'Lord Vishnu (Badrinath)',
    significance: 'Char Dham pilgrimage site, one of 108 Divya Desams',
    category: 'Char Dham'
  },
  {
    id: '5',
    name: 'Tirupati Balaji',
    location: 'Tirupati, Andhra Pradesh',
    description: 'Richest temple, dedicated to Lord Venkateswara (Vishnu avatar).',
    detailedInfo: 'The Tirumala Venkateswara Temple, commonly known as Tirupati Balaji, is the richest temple in the world and one of the most visited religious sites globally. Located on the Tirumala Hills in Andhra Pradesh, the temple is dedicated to Lord Venkateswara, an incarnation of Vishnu. The temple receives millions of pilgrims annually and donations worth hundreds of crores. According to legend, Lord Venkateswara borrowed money from Kubera for his wedding with Goddess Padmavati, and devotees donate money to help repay this debt. The temple\'s architecture is a magnificent example of Dravidian style. The main deity is adorned with precious jewels and the famous "Tirumala Laddu" is considered sacred prasadam. The temple runs various charitable activities including free meals, education, and healthcare services.',
    image: 'https://tirupatitirumalainfo.com/wp-content/uploads/2022/08/tirumala-current-booking.webp',
    visitCount: 3245,
    deity: 'Lord Venkateswara (Vishnu)',
    significance: 'Richest temple in the world, most visited pilgrimage site',
    category: 'Vishnu Temple'
  },
  {
    id: '6',
    name: 'Jagannath Puri Temple',
    location: 'Puri, Odisha',
    description: 'Famous for Rath Yatra, dedicated to Lord Jagannath.',
    detailedInfo: 'The Jagannath Temple in Puri is one of the most sacred temples dedicated to Lord Jagannath, a form of Vishnu. It is part of the Char Dham pilgrimage and famous worldwide for the annual Rath Yatra (Chariot Festival). The temple was built in the 12th century by King Anantavarman Chodaganga Deva. The main deities are Lord Jagannath, his brother Balabhadra, and sister Subhadra. The unique wooden idols are replaced every 12-19 years in a ceremony called Nabakalebara. The temple kitchen is one of the largest in the world, preparing food for thousands of devotees daily. Non-Hindus are not allowed inside the temple. The Rath Yatra attracts millions of devotees who pull the massive chariots through the streets of Puri.',
    image: 'https://tse1.explicit.bing.net/th/id/OIP.LpoEKKolZPOiToV5tXqK0gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3',
    visitCount: 2156,
    deity: 'Lord Jagannath (Krishna)',
    significance: 'Char Dham site, famous for Rath Yatra festival',
    category: 'Char Dham'
  },
  {
    id: '7',
    name: 'Rameshwaram Temple',
    location: 'Rameshwaram, Tamil Nadu',
    description: 'One of the Char Dham sites, connected to Ramayana.',
    detailedInfo: 'The Ramanathaswamy Temple in Rameshwaram is one of the most sacred temples dedicated to Lord Shiva and is part of both the Char Dham and twelve Jyotirlinga pilgrimages. The temple holds immense significance in the Ramayana epic, as it is believed that Lord Rama worshipped Shiva here to absolve himself of the sin of killing Ravana. The temple is famous for its magnificent corridors, which are among the longest in the world. The temple has 22 wells with water of different tastes, and taking a bath in these wells is considered sacred. The temple\'s architecture is a splendid example of Dravidian style with towering gopurams. Pilgrims traditionally visit Rameshwaram after visiting Varanasi, as it completes the spiritual journey from north to south India.',
    image: 'https://live.staticflickr.com/4041/4365206028_bf1f5cc209.jpg',
    visitCount: 1789,
    deity: 'Lord Shiva (Ramanathaswamy)',
    significance: 'Char Dham and Jyotirlinga, connected to Ramayana',
    category: 'Char Dham'
  },
  {
    id: '8',
    name: 'Dwarkadhish Temple',
    location: 'Dwarka, Gujarat',
    description: 'Ancient temple dedicated to Lord Krishna.',
    detailedInfo: 'The Dwarkadhish Temple, also known as the Jagat Mandir, is dedicated to Lord Krishna and is located in Dwarka, Gujarat. This ancient temple is believed to be 2500 years old and is one of the Char Dham pilgrimage sites. According to Hindu scriptures, Dwarka was the kingdom of Lord Krishna and the temple stands at the same location where Krishna\'s residential palace was situated. The temple\'s architecture is magnificent with intricate carvings and a 78-meter high spire. The main deity is a black marble statue of Krishna in his four-armed form. The temple is also significant as it is mentioned in various ancient texts including the Skanda Purana and Vishnu Purana. The nearby Gomti Ghat is where devotees take holy baths before visiting the temple.',
    image: 'https://i.pinimg.com/originals/e6/f3/a3/e6f3a3de9e134319002f1e395cf59c54.jpg',
    visitCount: 1432,
    deity: 'Lord Krishna (Dwarkadhish)',
    significance: 'Char Dham site, Krishna\'s ancient kingdom',
    category: 'Char Dham'
  },
  {
    id: '9',
    name: 'Vaishno Devi Temple',
    location: 'Katra, Jammu & Kashmir',
    description: 'Cave shrine of Goddess Vaishno Devi, one of the most visited temples.',
    detailedInfo: 'The Vaishno Devi Temple is one of the most revered Hindu temples dedicated to Goddess Vaishno Devi, located in the Trikuta Mountains near Katra in Jammu and Kashmir. The temple is situated in a cave at an altitude of 5,200 feet and attracts millions of pilgrims annually. According to legend, Goddess Vaishno Devi was born as Vaishnavi to kill the demon Bhairon Nath. The temple houses three natural rock formations called Pindies, representing the three forms of the Goddess - Mahakali, Mahalakshmi, and Mahasaraswati. The journey to the temple involves a 13 km trek from Katra, though helicopter services are also available. The temple is open throughout the year and is managed by the Shri Mata Vaishno Devi Shrine Board. The temple provides free accommodation and meals to pilgrims.',
    image: 'https://tse3.mm.bing.net/th/id/OIP.P-MgnaslkFe0tsiIyvFrAwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    visitCount: 2876,
    deity: 'Goddess Vaishno Devi',
    significance: 'Most visited temple, sacred cave shrine',
    category: 'Devi Temple'
  },
  {
    id: '10',
    name: 'Meenakshi Temple',
    location: 'Madurai, Tamil Nadu',
    description: 'Architectural marvel dedicated to Goddess Meenakshi and Lord Sundareswarar.',
    detailedInfo: 'The Meenakshi Amman Temple is a historic Hindu temple located in Madurai, Tamil Nadu. It is dedicated to Goddess Meenakshi (a form of Parvati) and her consort Lord Sundareswarar (a form of Shiva). The temple is a magnificent example of Dravidian architecture and is considered one of the most outstanding examples of South Indian temple architecture. The temple complex covers 14 acres and has 14 gopurams (gateway towers), the tallest being 52 meters high. The temple has over 33,000 sculptures and is famous for its Hall of Thousand Pillars, each pillar uniquely carved. According to legend, the temple was built by Indra when he found a Shiva Linga in a forest. The temple conducts elaborate daily rituals and festivals, with the annual Meenakshi Thirukalyanam (celestial wedding) being the most significant celebration.',
    image: 'https://tse1.mm.bing.net/th/id/OIP.wIqRYTleXHR2vXVT8tBW2QHaEK?rs=1&pid=ImgDetMain&o=7&rm=3',
    visitCount: 1987,
    deity: 'Goddess Meenakshi & Lord Sundareswarar',
    significance: 'Architectural marvel, Dravidian temple architecture',
    category: 'Shiva-Parvati Temple'
  }
];