export type GymProfile = {
  name: string;
  tagline: string;
  city: string;
  phone: string | null;
  email: string | null;
  address: string | null;
  hours: string | null;
};

export const GYM: GymProfile = {
  name: "Brutal Fight Club",
  tagline: "Hyderabad. Boxing, fight nights, and serious training.",
  city: "Hyderabad",
  phone: "+91 90322 74069",
  email: "brutalfightclub@gmail.com",
  address:
    "23-107/4 NH65, Saroornagar, Sri Sai Shivani Complex, Kamala Nagar, Hyderabad, Telangana 500035",
  hours: "Mon–Sat 6:00 AM – 10:00 PM · Sun 6:00 AM – 10:00 AM",
};

export function getSite() {
  return GYM;
}
