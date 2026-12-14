// Dropdown for changing the status of a record in the admin dashboard.
// Props: value (current status), options (list of strings), onChange (receives the new status)
function StatusSelect({ value, options, onChange, label }) {
  return (
    <>
      <label className="sr-only" htmlFor={`status-${label}`}>Status for {label}</label>
      <select
        id={`status-${label}`}
        className="status-select"
        value={value || options[0]}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </>
  );
}

export default StatusSelect;
