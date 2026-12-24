export type StudioService = {
  title: string;
  meta: string;
  image?: string;
  imageAlt?: string;
};

// What the studio sells. There is no photobooth: the owner confirmed in
// December 2026 that the neon photobooth wall and photobooth packages are not offered.
export const studioServices: StudioService[] = [
  {
    title: "Studio hire",
    meta: "£55 an hour, 2-hour minimum. The lights, backdrops and changing room are included.",
    image: "/assets/gallery/919177f2-e71e-4881-90d0-b0eef3b4ccfc.jpg",
    imageAlt: "The white cyclorama in the studio",
  },
  {
    title: "Photo sessions",
    meta: "Our photographer shoots it for you, with edited images included. From £110, Monday to Thursday.",
    image: "/assets/gallery/0597e892-11ea-4d66-858d-c956f9f6fc6e.jpg",
    imageAlt: "Shooting tethered to a laptop during a session",
  },
  {
    title: "Student rate",
    meta: "£35 an hour for personal and course work, with valid student ID. Studio hire only.",
    image: "/assets/gallery/IMG_7808.JPG",
    imageAlt: "A styled corner of the studio",
  },
];

export type GalleryCategory = "Behind the scenes" | "Studio corners" | "Kit and sets";

export type GalleryItem = {
  /** Short title shown under the photo. */
  artist: string;
  /** What the photo shows; also the image alt text. */
  focus: string;
  src: string;
  category: GalleryCategory;
};

export const studioGallery: GalleryItem[] = [
  {
    artist: "Behind the lens",
    focus: "Shooting tethered to a laptop",
    src: "/assets/gallery/0597e892-11ea-4d66-858d-c956f9f6fc6e.jpg",
    category: "Behind the scenes",
  },
  {
    artist: "Clothing shoot",
    focus: "A tethered clothing shoot on the white backdrop",
    src: "/assets/gallery/09221174-0c46-4aa0-92c0-ee51b9af5ca4.jpg",
    category: "Behind the scenes",
  },
  {
    artist: "Lounge corner",
    focus: "Styled lounge corner",
    src: "/assets/gallery/IMG_7808.JPG",
    category: "Studio corners",
  },
  {
    artist: "Lights set up",
    focus: "Lighting ready before a shoot",
    src: "/assets/gallery/IMG_7809.JPG",
    category: "Kit and sets",
  },
  {
    artist: "Stools and plinths",
    focus: "Stools and plinths for portraits and products",
    src: "/assets/gallery/B152F374-AA91-4F11-B52F-FB6F0907342C.jpg",
    category: "Kit and sets",
  },
  {
    artist: "Mirror corner",
    focus: "Mirror and high table corner",
    src: "/assets/gallery/5F978C66-0CA5-46F1-8156-3E610244CDD4.jpg",
    category: "Studio corners",
  },
  {
    artist: "Unit 3E",
    focus: "White cyclorama",
    src: "/assets/gallery/919177f2-e71e-4881-90d0-b0eef3b4ccfc.jpg",
    category: "Kit and sets",
  },
  {
    artist: "On set",
    focus: "A shoot on the studio set",
    src: "/assets/gallery/c66dafbf-5a57-4d92-bce9-67dd277a70b9.jpg",
    category: "Behind the scenes",
  },
  {
    artist: "Lighting",
    focus: "Strobes and modifiers",
    src: "/assets/gallery/33e978bc-6077-4c5d-9f38-9d23945f3353.jpg",
    category: "Kit and sets",
  },
  {
    artist: "Textured backdrop",
    focus: "Textured grey backdrop",
    src: "/assets/gallery/3f4d65d6-7a25-44cc-a4f4-a1ded7995f3a.jpg",
    category: "Kit and sets",
  },
  {
    artist: "Styled corner",
    focus: "Round mirror, side table and rug",
    src: "/assets/gallery/6504BBB4-A551-4117-9E3D-FA7E74837027.jpg",
    category: "Studio corners",
  },
  {
    artist: "Product table",
    focus: "Product shot set-up with colour paper rolls",
    src: "/assets/gallery/AED2EF36-E44C-48A6-B44C-5E30E05B3815.jpg",
    category: "Kit and sets",
  },
];
