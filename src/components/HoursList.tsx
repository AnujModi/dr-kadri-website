import { officeHours } from "../data/practice";

export default function HoursList() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 sm:gap-x-5 gap-y-2 text-[15px] sm:text-base text-gray-700 sm:whitespace-nowrap">
      {officeHours.map(({ days, label }) => (
        <div key={days} className="contents">
          <dt>{days}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}
