// Option 6: Heritage Tours Data
import petraImg from '../assets/images/petra2.jpeg';
import wadiRumImg from '../assets/images/wadi_rum1.jpg';
import ammanImg from '../assets/images/amman1.jpg';

export const tours = [
    {
        id: "historical-traverse",
        title: "The Historical Traverse",
        subtitle: "A comprehensive 10-day survey of Jordan's major historical epochs",
        duration: { days: 10, nights: 9 },
        destinations: ["Amman", "Jerash", "Petra", "Wadi Rum", "Dead Sea"],
        departures: [
            { date: "2026-03-15", spotsTotal: 12, spotsRemaining: 6 },
            { date: "2026-04-20", spotsTotal: 12, spotsRemaining: 12 },
        ],
        pricing: {
            shared: 4299,
            private: 5499,
            currency: "USD",
        },
        images: { hero: petraImg },
        expediaUrl: "https://www.expedia.com/"
    },
    {
        id: "southern-desert-expedition",
        title: "The Southern Desert Expedition",
        subtitle: "A 5-day focused itinerary exploring Wadi Rum and the Red Sea port of Aqaba",
        duration: { days: 5, nights: 4 },
        destinations: ["Wadi Rum", "Aqaba"],
        departures: [
            { date: "2026-04-05", spotsTotal: 12, spotsRemaining: 2 },
            { date: "2026-05-10", spotsTotal: 12, spotsRemaining: 8 },
        ],
        pricing: {
            shared: 2199,
            private: 2899,
            currency: "USD",
        },
        images: { hero: wadiRumImg },
        expediaUrl: "https://www.expedia.com/"
    },
    {
        id: "northern-antiquities",
        title: "Northern Antiquities Syllabus",
        subtitle: "A specialized 4-day excursion into the Roman architectural legacy of the Decapolis",
        duration: { days: 4, nights: 3 },
        destinations: ["Amman", "Jerash", "Umm Qais", "Ajloun"],
        departures: [
            { date: "2026-03-25", spotsTotal: 8, spotsRemaining: 4 },
            { date: "2026-05-15", spotsTotal: 8, spotsRemaining: 8 },
        ],
        pricing: {
            shared: 1899,
            private: 2499,
            currency: "USD",
        },
        images: { hero: ammanImg },
        expediaUrl: "https://www.expedia.com/"
    }
];
