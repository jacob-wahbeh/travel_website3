// Option 6: Heritage Gallery Data (Rigid structure)
import amman1 from '../assets/images/amman1.jpg';
import amman2 from '../assets/images/amman2.jpg';
import petra1 from '../assets/images/petra2.jpeg';
import petra2 from '../assets/images/petra2.jpeg'; // Reusing for placeholder
import wadiRum1 from '../assets/images/wadi_rum1.jpg';
import wadiRum2 from '../assets/images/wadi_rum2.jpg';
import deadSea1 from '../assets/images/dead_sea1.jpg';
import deadSea2 from '../assets/images/dead_sea2.jpg';
import redSea1 from '../assets/images/red_sea1.jpg';
import redSea2 from '../assets/images/red_sea2.jpg';

export const categories = [
    { id: 'All', label: 'All Photos' },
    { id: 'Petra', label: 'Nabatean Ruins (Petra)' },
    { id: 'Wadi Rum', label: 'Geology (Wadi Rum)' },
    { id: 'Dead Sea', label: 'Dead Sea Basin' },
    { id: 'Red Sea', label: 'Aqaba & Red Sea' },
    { id: 'Amman', label: 'Roman Antiquities (Amman)' }
];

export const galleryImages = [
    {
        id: 1,
        src: amman1,
        alt: 'Roman Theater in Amman',
        title: 'The Roman Theater',
        location: 'Amman, Jordan',
        category: 'Amman'
    },
    {
        id: 2,
        src: petra1,
        alt: 'The Treasury at Petra',
        title: 'Al-Khazneh (The Treasury)',
        location: 'Petra, Jordan',
        category: 'Petra'
    },
    {
        id: 3,
        src: wadiRum1,
        alt: 'Wadi Rum desert landscape',
        title: 'Jabal Ram Formations',
        location: 'Wadi Rum Protected Area',
        category: 'Wadi Rum'
    },
    {
        id: 4,
        src: deadSea1,
        alt: 'Floating in the Dead Sea',
        title: 'High Salinity Waters',
        location: 'Dead Sea Basin',
        category: 'Dead Sea'
    },
    {
        id: 5,
        src: redSea1,
        alt: 'Coral reefs in the Red Sea',
        title: 'Gulf of Aqaba Reefs',
        location: 'Aqaba, Jordan',
        category: 'Red Sea'
    },
    {
        id: 6,
        src: amman2,
        alt: 'Amman Citadel',
        title: 'Temple of Hercules Details',
        location: 'Amman Citadel',
        category: 'Amman'
    },
    {
        id: 7,
        src: petra2,
        alt: 'The Monastery at Petra',
        title: 'Ad-Deir (The Monastery)',
        location: 'Petra, Jordan',
        category: 'Petra'
    },
    {
        id: 8,
        src: wadiRum2,
        alt: 'Bedouin camp in Wadi Rum',
        title: 'Traditional Desert Encampment',
        location: 'Wadi Rum',
        category: 'Wadi Rum'
    },
    {
        id: 9,
        src: deadSea2,
        alt: 'Salt formations at the Dead Sea',
        title: 'Crystallized Salt Shores',
        location: 'Dead Sea, Jordan',
        category: 'Dead Sea'
    },
    {
        id: 10,
        src: redSea2,
        alt: 'Marine life in the Red Sea',
        title: 'Endemic Marine Species',
        location: 'Aqaba Marine Park',
        category: 'Red Sea'
    }
];
