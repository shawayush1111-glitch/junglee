import { MenuItem, Review, GalleryItem } from "./types";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "sizzlers",
    title: "Botanical Sizzlers",
    description: "A sensory spectacle of grilled seasonal vegetables and artisanal sauces, served dramatically on a smoking hot plate.",
    category: "Signature",
    tag: "Chef's Choice",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuoG-QBv-uqk5N7SO20XAIEgJ5_ZKEg96xxv3UN5dObbHZurww9OJJ3C0BFmjtiHTi3mNMNsxUcIPDuoRpuluig9n9sdvVnSHnDcpnbTT9JKsaLLoJe7AOJLywt3Z-vHuI7vuQecT7b3WVqvjogY_Ykcor3TxpWfU7iZ-pj5FUjCbXvZDI0bPugT2VrZX4w6RlFRDrCblEnWwuTs9q_bx5b0J2feF69pekM3Pf8xaojepN7Tg9Nk-8ztzc",
  },
  {
    id: "khao-suey",
    title: "Authentic Khao Suey",
    description: "A fragrant Burmese noodle soup infused with rich coconut milk, aromatic spices, and a delicate array of fresh garnishes.",
    category: "Signature",
    tag: "Vegan",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsVTaFNyDBVOj_vFPKejAlustIM7o-KN5TRfB1hNlX5Ha-4TpgnDDp2GdS3xCv0PsXzF5a1I37SzhY9zDB6GgWRSSzDrHL2HI7LAKqQgReGvg1dBMxLtpqPNvLnDXAvwYe-lKwHIaLapYaIZW2OmsmPuPWopwniVOJ2xXLdfIT8YN05CGL8wKlPdrtAdv38ZLHKg-N8Lubq1nvr_wHYPPO6N8_YPNLnbu3_D11HvD5M_uyb-GdYMdVea8Q",
  },
  {
    id: "mocktails",
    title: "Artisanal Mocktails",
    description: "Refreshing, complex libations crafted with house-made botanical syrups, fresh herbs, and exotic fruit infusions.",
    category: "Drinks",
    tag: "Botanical",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvJTr3s4Boz8hbJrPdOHXJbHUpzCTbAEeR6dHtEk6cIH9jVK5rIKQmI87ZJW56F-XE1c7X7ymK4lQqt_pv2rmGlNyCd9zJmVPaKtzFGLgbr-kV0lJTlXxwEddNCWW4QORET091X0XgaRQfS2KdkNBkby9UrK0oIU3eFVxgLEDaJgYQyZGoV_cO1AdgqURJnReaypcIiM_-C53tLod6-hxPXERxMh0CYWU2LzgLdw0R4qlqWgUWxxdDPdv0",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Glass Oasis",
    subtitle: "Dappled canopy seating area",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtWR20BaZzg4_W5AklWmG_zEV3IgNvnHaUCA1hevs7pkyqMIH6vhpZcR1OsNkTEcUezpNnB5Sr0JgssuT5J6-N7CKKUijF55W-3uOS0cE5I25rUXo09TKnS1EWvTQYr6pT425fgbwVn4eZ_TudOVchNeS4x5B6qKmY9NHGCMlOt8655e2n8e-gO1ChBtJMbqYw42R5J5sD97GlRBi0IgCH3HhtxL_Y_1QfQyUdUy4vcW2LNpGgzbRH4lq8",
  },
  {
    id: "gal-2",
    title: "Sizzler Mastery",
    subtitle: "Chef's theatrical skillet prep",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuoG-QBv-uqk5N7SO20XAIEgJ5_ZKEg96xxv3UN5dObbHZurww9OJJ3C0BFmjtiHTi3mNMNsxUcIPDuoRpuluig9n9sdvVnSHnDcpnbTT9JKsaLLoJe7AOJLywt3Z-vHuI7vuQecT7b3WVqvjogY_Ykcor3TxpWfU7iZ-pj5FUjCbXvZDI0bPugT2VrZX4w6RlFRDrCblEnWwuTs9q_bx5b0J2feF69pekM3Pf8xaojepN7Tg9Nk-8ztzc",
  },
  {
    id: "gal-3",
    title: "Heritage Khao Suey",
    subtitle: "Rich, spiced coconut layers",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLsVTaFNyDBVOj_vFPKejAlustIM7o-KN5TRfB1hNlX5Ha-4TpgnDDp2GdS3xCv0PsXzF5a1I37SzhY9zDB6GgWRSSzDrHL2HI7LAKqQgReGvg1dBMxLtpqPNvLnDXAvwYe-lKwHIaLapYaIZW2OmsmPuPWopwniVOJ2xXLdfIT8YN05CGL8wKlPdrtAdv38ZLHKg-N8Lubq1nvr_wHYPPO6N8_YPNLnbu3_D11HvD5M_uyb-GdYMdVea8Q",
  },
  {
    id: "gal-4",
    title: "Enchanted Bloom",
    subtitle: "Orchid and rosemary botanical elixir",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvJTr3s4Boz8hbJrPdOHXJbHUpzCTbAEeR6dHtEk6cIH9jVK5rIKQmI87ZJW56F-XE1c7X7ymK4lQqt_pv2rmGlNyCd9zJmVPaKtzFGLgbr-kV0lJTlXxwEddNCWW4QORET091X0XgaRQfS2KdkNBkby9UrK0oIU3eFVxgLEDaJgYQyZGoV_cO1AdgqURJnReaypcIiM_-C53tLod6-hxPXERxMh0CYWU2LzgLdw0R4qlqWgUWxxdDPdv0",
  },
  {
    id: "gal-5",
    title: "Botanical Canopy",
    subtitle: "Averdant lush retreat",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLtWR20BaZzg4_W5AklWmG_zEV3IgNvnHaUCA1hevs7pkyqMIH6vhpZcR1OsNkTEcUezpNnB5Sr0JgssuT5J6-N7CKKUijF55W-3uOS0cE5I25rUXo09TKnS1EWvTQYr6pT425fgbwVn4eZ_TudOVchNeS4x5B6qKmY9NHGCMlOt8655e2n8e-gO1ChBtJMbqYw42R5J5sD97GlRBi0IgCH3HhtxL_Y_1QfQyUdUy4vcW2LNpGgzbRH4lq8",
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Aarav Mukherjee",
    role: "Culinary Enthusiast",
    rating: 5,
    text: "Junglee Cafe Mystique is a visual and gastronomic masterpiece in Salt Lake. The signature Khao Suey was wonderfully balanced, and the ambience genuinely felt like a lush luxury jungle escape.",
  },
  {
    id: "rev-2",
    name: "Shreya Sen",
    role: "Lifestyle Critic",
    rating: 5,
    text: "Truly an Awwwards-tier space in real life! The soft glass dividers, the canopy of hanging orchids, and the warm mocktails are perfect. The attention to vegetarian and Jain-friendly culinary safety is exemplary.",
  },
  {
    id: "rev-3",
    name: "Rohan Dasgupta",
    role: "Botanist & Designer",
    rating: 5,
    text: "The combination of the deep Sage Greens, the caramel accents, and the rich wood textures is deeply restorative. It’s not just a cafe, it’s a tranquil sensory sanctuary.",
  },
];
