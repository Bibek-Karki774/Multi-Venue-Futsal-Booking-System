const PitchLine = () => {
  return (
    <div className="relative flex h-16 items-center justify-center">
      <div className="absolute inset-x-0 h-px bg-white/10" />
      <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-green/50 bg-dark">
        <div className="h-1.5 w-1.5 rounded-full bg-green" />
      </div>
    </div>
  );
};

export default PitchLine;