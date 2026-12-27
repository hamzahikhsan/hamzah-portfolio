import { image, type CaseStudyItem } from "./types";

const cover = image("projects/faza-rent-car.png", 1728, 1080, "FAZA Rent Car home page");

const shot = (name: string, alt: string) => image(`work/faza-rent-car/${name}.webp`, 1440, 900, alt);

export const faza: CaseStudyItem = {
  id: "faza-rent-car",
  title: "FAZA Rent Car: Car & Motorbike Rental Website",
  seoTitle: "FAZA Rent Car Website",
  client: "PT FAZA Cemerlang Abadi",
  role: "UI/UX & Frontend",
  duration: "2026",
  status: "Live",
  category: "Website",
  year: "2026",
  summary:
    "A rental website for cars with a driver and self-drive motorbikes in Cikarang, with a booking flow that ends in WhatsApp.",
  cover,
  theme: { bg: "#0B52CC", fg: "#FFFFFF" },
  tags: ["Rental", "Booking", "WhatsApp"],
  tools: ["Next.js"],
  link: "https://www.rentalmobilcikarang.com/",
  linkLabel: "Visit the site",
  sections: [
    {
      kind: "text",
      title: "Introduction",
      paragraphs: [
        "FAZA Rent Car serves Cikarang, Bekasi and the surrounding area, and has operated since 2022.",
        "The redesigned site shows the fleet with a detail page per vehicle and connects the booking flow to the customer service team on WhatsApp.",
        "It is organised into six pages: home, fleet, about, terms, gallery and blog, and contact. The interface copy is in Indonesian.",
      ],
    },
    {
      kind: "facts",
      title: "What the site holds",
      items: [
        { label: "Fleet", value: "26 units listed in December 2026, cars and motorbikes, each with its own detail page" },
        { label: "Services", value: "Self-drive, or with a driver" },
        { label: "Gallery", value: "133 fleet photos" },
        { label: "Service area", value: "Cikarang, Bekasi, Karawang and Jakarta" },
        { label: "Company", value: "PT FAZA Cemerlang Abadi, operating since 2022" },
      ],
    },
    {
      kind: "screens",
      title: "Key pages",
      intro: "Screens captured from the live site.",
      items: [
        { image: shot("fleet", "Fleet page with a vehicle type filter and a grid of cars"), title: "Fleet", body: "Filter by cars or motorbikes, sort the list, then open a unit or message customer service from its card." },
        { image: shot("detail", "Toyota Alphard detail page with photos and specifications"), title: "Vehicle detail", body: "Photo gallery, specifications, features, a booking button and a quick WhatsApp button." },
        { image: shot("booking-form", "Booking form dialog for the Toyota Alphard"), title: "Booking form", body: "Name, start date, duration, service type and an optional pickup location, sent as a WhatsApp message." },
        { image: shot("area", "Service area list with delivery prices and a map"), title: "Delivery area", body: "Delivery prices by area are visible before anyone starts a chat." },
        { image: shot("terms", "Terms page with renter requirements, payment and cancellation rules"), title: "Terms", body: "Requirements, usage rules, payment and cancellation on one page." },
        { image: shot("gallery", "Gallery of fleet photos"), title: "Gallery", body: "Real photos of the units, inside and out." },
      ],
    },
    {
      kind: "steps",
      title: "Booking flow",
      intro: "The four steps as they appear on the live site.",
      items: [
        { marker: "1", title: "Pick a vehicle", body: "Browse the fleet, filter by need, and open the vehicle's detail page." },
        { marker: "2", title: "Fill in the form", body: "Name, date, duration, and service type: self-drive or with a driver." },
        { marker: "3", title: "Chat on WhatsApp", body: "The message is structured automatically. Customer service checks availability and confirms the price." },
        { marker: "4", title: "Confirm and go", body: "Pay the down payment, then the vehicle is picked up or delivered." },
      ],
    },
    {
      kind: "cards",
      title: "Terms stated up front",
      intro: ["The questions a renter would otherwise ask in chat are answered on the site."],
      items: [
        { title: "Requirements", body: "At least 21 years old with a valid ID card. Self-drive also needs the matching driving licence, plus a deposit for some units." },
        { title: "Payment", body: "A down payment of at least 50% confirms the booking. Bank transfer (BCA, Mandiri, BRI) or cash, with the balance paid before handover." },
        { title: "Cancellation", body: "Full refund of the down payment two or more days ahead, half one day ahead, none on the day." },
        { title: "Delivery and extras", body: "Free delivery across the five Cikarang districts and Rp25,000 to Bekasi city. Fuel is not included and overtime is Rp50,000 per hour." },
      ],
    },
  ],
};
