function InputField({ label, error, ...props }) {
  return (
    <div className="mb-4">
      <label
        htmlFor={props.id}
        className="mb-1.5 block text-sm font-bold"
      >
        {label}
      </label>

      <input
        {...props}
        className="min-h-11 w-full rounded-xl border border-[rgba(255,255,255,0.34)] bg-dark px-4 py-3 text-[15px] text-[#EFE9DE] placeholder:text-[#A1A1A6] focus:outline-2 focus:outline-green focus:outline-offset-1"
      />

      {error && (
        <p className="mt-[5px] text-[13px] font-bold text-[#FF8A8A]">
          {error}
        </p>
      )}
    </div>
  );
}

export default InputField;