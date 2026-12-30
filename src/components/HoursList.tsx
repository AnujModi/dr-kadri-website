import { officeHours } from "../data/practice";

export default function HoursList() {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-gray-700">
      {officeHours.map(({ days, label }) => (
        <div key={days} className="contents">
          <dt>{days}</dt>
          <dd>{label}</dd>
        </div>
      ))}
    </dl>
  );
}
