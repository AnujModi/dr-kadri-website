import { directionsUrl, fullAddress, officeHours, practice } from "../data/practice";

export default function TopBar() {
  return (
    <div className="bg-gray-900 text-white text-sm">
      <div className="flex items-center justify-center md:justify-between gap-6 px-4 sm:px-6 2xl:px-8">
        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="hidden md:inline-block py-2 hover:underline underline-offset-4">
          {fullAddress}<span className="sr-only"> (opens directions in Google Maps)</span>
        </a>
        <p className="hidden lg:block">{officeHours[0].days}, {officeHours[0].label}</p>
        <a href={practice.phoneHref} className="inline-flex min-h-11 md:min-h-0 items-center py-2 font-medium hover:underline underline-offset-4">
          Call {practice.phone}
        </a>
      </div>
    </div>
  );
}
