# **App Name**: BloodLink Kerala

## Core Features:

- Blood Group Search: Users can select a specific blood group from a prominent interface to instantly filter available blood resources.
- Dynamic Blood Resource Listing: Displays comprehensive lists of blood banks and individual donors, including name, location (district/city), contact number, and vital details like units available or last donation date.
- Tabbed Results View: Organizes search results into easily navigable 'Blood Banks' and 'Donors' tabs, each with a count badge for clarity.
- Real-time Availability Indicator: Each listing prominently features a visual status dot: a pulsing green dot for 'Available Now' and a static red dot for 'Currently Unavailable'.
- Direct Dial Contact: 'Contact Now' buttons on each listing allow users to directly initiate a phone call to the blood bank or donor's provided number.
- New Donor Registration: Provides a user-friendly form to allow new individuals to register as donors, contributing to the available blood resource pool, with a success caption upon registration.
- Live Available Donor Count: A prominent display in the navbar showing the real-time count of individual donors currently marked as 'Available Now'.

## Style Guidelines:

- Primary accent color (Red): `#E53E3E`. This vivid red is used to emphasize urgency, action buttons, and indicates 'unavailable' status, reflecting the critical nature of blood resources. The hue is based on a pure red (H:0).
- Background color (White): `#FFFFFF`. A clean, stark white provides a medical, clinical aesthetic that maximizes content readability and a sense of cleanliness. This color also sets the stage for a light color scheme.
- Primary text/UI color (Dark Navy): `#131E33`. A deep, professional dark navy, derived from a cool blue hue (H:220, S:50%, L:15%), is utilized for headings, body text, and structural elements to offer strong contrast against the white background and complement the red accents without clashing.
- Availability Status color (Green): `#17CC17`. A bright, clear green (H:120, S:80%, L:45%) is specifically chosen for the 'available' status indicator, providing an immediate and easily distinguishable visual cue for active resources.
- Body and headline font: 'Inter' (sans-serif). Selected for its modern, clean, and highly legible characteristics, 'Inter' supports the objective and clear presentation of medical data across various screen sizes.
- Usage of intuitive and clean vector-based icons for UI elements such as location pins, phone dials, and blood group markers, consistent with a medical and informative aesthetic.
- Distinctive availability indicators: A green pulsing dot for 'Available Now' and a static red dot for 'Currently Unavailable' are crucial visual elements for rapid information scanning.
- Responsive design across all devices (mobile, tablet, desktop), ensuring optimal viewing and interaction experience without compromising clarity.
- Homepage features a prominent hero section with the tagline 'Every Drop Counts. Find Blood Across Kerala Instantly.', leading directly to the blood group search interface.
- Structured two-tab results view to separate 'Blood Banks' and 'Donors' logically, making information easy to categorize and access.
- Subtle, continuous CSS keyframe pulsing animation (using `@keyframes pulse`) for the green 'Available Now' status dots to visually communicate real-time readiness.
- Smooth and instant filtering of blood resources without full page reloads, utilizing React's state management for a seamless and highly responsive user experience.