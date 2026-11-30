import { Camera, Laptop, MapPinOff, Smartphone } from "lucide-react";
import { extensions, faqs, removedList } from "@/content/seo-pages/shared";
import type { SeoPage } from "@/content/seo-pages/types";
import { hinglishFaqs } from "@/content/hinglish-faqs";

export const privacyPages: SeoPage[] = [
  {
    slug: "remove-exif-data",
    category: "privacy",
    tool: "remove-metadata",
    kinds: ["image"],
    icon: Camera,
    name: "EXIF Remover",
    title: "EXIF Remover: Remove EXIF Data from Photos",
    headline: "Remove EXIF data from photos.",
    description: `Delete camera model, serial numbers, timestamps, software and GPS from ${extensions(["image"])} photos in one click.`,
    keywords: [
      "exif remover",
      "remove exif data",
      "exif data remover online",
      "delete exif data",
      "strip exif",
      "exif cleaner",
      "photo metadata remover",
      "remove metadata from photo",
    ],
    intro: {
      heading: "What EXIF reveals about you",
      paragraphs: [
        "EXIF is the block of data a camera or phone writes into every photo: make and model, lens, exposure settings, the exact time it was taken, often a serial number and, with location turned on, GPS coordinates.",
        "Pexlora removes the whole EXIF block together with XMP, IPTC, embedded thumbnails and the color profile. Orientation is applied to the pixels first, so the photo looks the same in every app.",
      ],
    },
    list: removedList([
      "Camera make, model and lens",
      "Serial numbers and owner name",
      "Date and time taken",
      "Exposure, ISO and focal length",
      "Editing software",
      "GPS latitude, longitude and altitude",
    ]),
    faqs: [
      {
        question: "How do I remove EXIF data from a photo?",
        answer:
          "Drop the photo into the box above and choose Remove Metadata. Download the clean copy, which has no EXIF, XMP or IPTC data.",
      },
      {
        question: "Will removing EXIF rotate my photo?",
        answer: "No. Orientation is applied to the pixels before the EXIF block is removed.",
      },
      {
        question: "Don't social networks remove EXIF already?",
        answer:
          "Many strip it on upload, but email, cloud links, messaging apps that send files and direct transfers usually keep it. Clean the file yourself before sending.",
      },
      faqs.imagePrivacy,
    ],
    related: ["remove-gps-from-photo", "exif-viewer", "remove-video-metadata"],
  },
  {
    slug: "remove-gps-from-photo",
    category: "privacy",
    tool: "remove-metadata",
    kinds: ["image", "video"],
    icon: MapPinOff,
    name: "Photo Location Remover",
    title: "Remove GPS Location from Photos & Videos",
    headline: "Remove location from photos and videos.",
    description:
      "Phones save exact GPS coordinates in photos and videos. Remove them before you share, post or send a file.",
    keywords: [
      "remove gps from photo",
      "remove location from photo",
      "remove geotag from photo",
      "delete photo location",
      "remove location data from picture",
      "remove gps from video",
      "how to remove location from a photo",
      "remove location from photo android",
      "hide location in photos before sharing",
      "remove location from photo before sending on whatsapp",
      "can someone find my location from a photo",
      "photo se location kaise hataye",
      "whatsapp photo se location kaise hataye",
      "फोटो से लोकेशन कैसे हटाएं",
    ],
    intro: {
      heading: "Your photos can point to your home",
      paragraphs: [
        "With location services on, your phone writes the latitude, longitude and altitude of every shot into the photo. iPhones and Android phones do the same for videos. Anyone who receives the original file can open that spot on a map.",
        "Drop photos or videos below. The report lists the coordinates it finds under GPS location, and the cleaned copy has none. Videos are cleaned on your device without re-encoding.",
      ],
    },
    list: removedList([
      "GPS latitude and longitude",
      "Altitude and camera direction",
      "Location tags in iPhone and Android videos",
      "Place names in XMP and IPTC",
      "Timestamps that show when you were there",
    ]),
    faqs: [
      {
        question: "How do I check if a photo has location data?",
        answer: "Drop it into the box above. If GPS data is present, it appears under GPS location with the coordinates.",
      },
      {
        question: "Can I remove location from videos too?",
        answer: "Yes. Location tags in MP4 and MOV files are removed without re-encoding the video.",
      },
      {
        question: "Should I just turn off location on my phone?",
        answer: "That stops new photos being tagged. Cleaning removes location from photos and videos you've already taken.",
      },
      {
        question: "Does WhatsApp remove location from photos?",
        answer:
          "Photos sent the normal way are compressed and usually lose their metadata. Photos sent as a document arrive untouched, location included. Clean the file first if you want to send it at full quality.",
      },
      {
        question: "Can someone find my location from a photo I send?",
        answer:
          "Yes, if the original file still has GPS data. Anyone who saves it can read the coordinates and open them on a map. A cleaned copy has none.",
      },
      hinglishFaqs.removeLocation,
    ],
    related: ["remove-location-from-iphone-photos", "remove-metadata-from-photo-android", "photo-location-finder"],
  },
  {
    slug: "remove-location-from-iphone-photos",
    category: "privacy",
    tool: "remove-metadata",
    kinds: ["image", "video"],
    icon: Smartphone,
    name: "iPhone Photo Location Remover",
    title: "Remove Location from iPhone Photos Before Sharing",
    headline: "Remove location from iPhone photos.",
    description:
      "Your iPhone saves where every photo and video was taken. Remove the location before you send, post or sell, right from Safari.",
    keywords: [
      "remove location from iphone photo",
      "remove metadata from photo iphone",
      "iphone photo location remove",
      "turn off location on iphone photos",
      "remove gps from iphone photo",
      "how to remove location from photo before sending",
      "remove location from photos before airdrop",
      "stop iphone saving location in photos",
      "remove date and location from iphone photo",
    ],
    intro: {
      heading: "Three ways to keep your location private",
      paragraphs: [
        "When you share from the Photos app, tap Share, then Options at the top, and turn Location off. To strip location from a photo in your library, open it, tap the info button, tap Adjust next to the map and choose No Location. To stop new photos being tagged, go to Settings, Privacy & Security, Location Services, Camera, and choose Never.",
        "To clean a file completely, including camera details and timestamps, open this page in Safari and drop the photo or video below. Images are saved back to Photos through the share sheet.",
        "Pexlora reads HEIC, JPG and PNG photos and MOV and MP4 videos, so you can drop photos straight from your iPhone without converting them. HEIC photos are cleaned on your device and stay HEIC.",
      ],
    },
    list: removedList([
      "GPS latitude, longitude and altitude",
      "Camera direction and speed",
      "iPhone model, lens and software version",
      "Date and time taken",
      "Location tags in iPhone videos",
    ]),
    faqs: [
      {
        question: "Does iMessage or AirDrop remove location?",
        answer:
          "Not always. AirDrop and Messages can send the original file with location unless you turn Location off in the share sheet Options.",
      },
      {
        question: "Can I clean HEIC photos?",
        answer:
          "Yes. HEIC photos are cleaned in your browser without being uploaded, and they keep their format and rotation. Only the metadata is removed.",
      },
      {
        question: "Where do cleaned photos go on iPhone?",
        answer: "Tap Save and choose Save Image in the share sheet. The clean copy lands in your Photos library.",
      },
    ],
    related: ["remove-metadata-from-photo-mac", "remove-gps-from-photo", "photo-location-finder"],
  },
  {
    slug: "remove-metadata-from-photo-android",
    category: "privacy",
    tool: "remove-metadata",
    kinds: ["image", "video"],
    icon: Smartphone,
    name: "Android Photo Metadata Remover",
    title: "Remove Metadata from Photos on Android Free",
    headline: "Remove metadata from Android photos.",
    description:
      "Android photos carry GPS, the phone model and the time they were taken. Clean them in Chrome before you send or post them.",
    keywords: [
      "remove metadata from photo android",
      "remove location from photo android",
      "how to remove geotag from photos android",
      "remove exif data android",
      "remove location from photos samsung",
      "android photo metadata remover",
      "remove gps from photo android",
      "android phone photo se location kaise hataye",
    ],
    intro: {
      heading: "Keep your location out of Android photos",
      paragraphs: [
        "To stop new photos being tagged, open your Camera app's settings and turn off the location tag option. Its name differs between Samsung, Pixel, Xiaomi and other phones. Some galleries, including Samsung's, also offer to remove location data on the share screen.",
        "Photos you've already taken still carry GPS coordinates, the phone model and the exact time. Open this page in Chrome on your phone, drop the photos or videos below and save the clean copies. JPG, PNG, WebP and HEIC photos and all videos are cleaned in your browser.",
      ],
    },
    list: removedList([
      "GPS latitude, longitude and altitude",
      "Phone make, model and camera settings",
      "Date and time taken",
      "Editing app and software tags",
      "Location tags in Android videos",
    ]),
    faqs: [
      {
        question: "Where do cleaned photos go on Android?",
        answer: "They're saved to your Download folder. Google Photos and most gallery apps list them there.",
      },
      {
        question: "Does a screenshot remove metadata?",
        answer:
          "A screenshot is a new image, so it doesn't carry the original's GPS, camera details or AI tags. It keeps its own date and loses quality. Cleaning the original keeps the full quality.",
      },
      {
        question: "Does sending a photo as a document keep its location?",
        answer:
          "Usually, yes. Messaging apps that send the original file keep its metadata, location included. Clean the photo first, then send the clean copy.",
      },
      hinglishFaqs.removeLocation,
    ],
    related: ["remove-gps-from-photo", "remove-exif-data", "photo-location-finder"],
  },
  {
    slug: "remove-metadata-from-photo-mac",
    category: "privacy",
    tool: "remove-metadata",
    kinds: ["image", "video"],
    icon: Laptop,
    name: "Mac Photo Metadata Remover",
    title: "Remove Metadata & Location from Photos on Mac",
    headline: "Remove metadata from photos on a Mac.",
    description:
      "Remove GPS, camera details, dates and AI tags from photos and videos on your Mac in Safari or Chrome. Nothing to install.",
    keywords: [
      "remove metadata from photo mac",
      "remove exif data mac",
      "remove location from photo mac",
      "remove location info preview mac",
      "remove metadata from image macos",
      "strip exif mac",
      "hide location photos mac",
    ],
    intro: {
      heading: "What the Mac can do on its own",
      paragraphs: [
        "In the Photos app, select a photo and choose Image, then Location, then Hide Location. When you export with File, then Export, untick Location Information. For a single file, open it in Preview, choose Tools, then Show Inspector, open the GPS tab and click Remove Location Info.",
        "None of these remove the camera model, the date taken, the editing software or AI tags. To strip everything at once, drop photos and videos below. JPG, PNG, WebP and HEIC files from your iPhone are cleaned in your browser and keep their format.",
      ],
    },
    list: removedList([
      "GPS location and place names",
      "Camera and lens details",
      "Date and time taken",
      "Editing software and history",
      "C2PA credentials and AI generator tags",
      "Location tags in MOV and MP4 videos",
    ]),
    faqs: [
      {
        question: "Does Hide Location in Photos remove the GPS data?",
        answer:
          "It hides the location inside Photos and leaves it out when you share from there. A copy exported with Location Information unticked has no GPS, but it still has the camera details and dates.",
      },
      {
        question: "Can I clean HEIC photos from my iPhone on a Mac?",
        answer:
          "Yes. HEIC photos are cleaned in your browser without being uploaded, and they stay HEIC with the same rotation.",
      },
      {
        question: "Can I clean a whole folder of photos?",
        answer:
          "Select the photos in Finder and drag them onto the box above, then download the clean copies together as a ZIP.",
      },
    ],
    related: ["remove-location-from-iphone-photos", "remove-exif-data", "remove-gps-from-photo"],
  },
];
