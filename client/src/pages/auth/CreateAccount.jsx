import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Upload } from "lucide-react";
import { useAuth } from "../../store/auth";
import InputField from "../../components/ui/InputField";
import { ownerRegisterSchema, registerSchema } from "../../validation/auth";

const CreateAccount = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "player",
    venueName: "",
    venueAddress: "",
    venueCity: "",
    venuePhone: "",
    venueDescription: "",
  });
  const [photos, setPhotos] = useState([]);
  const [document, setDocument] = useState(null);
  const [errors, setErrors] = useState({});
  const [showNotice, setShowNotice] = useState(false);
  const { login } = useAuth();
  const photoInputRef = useRef(null);
  const docInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const clearPhotos = () => {};

  const clearDocument = () => {};

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: ["Passwords do not match."] });
      setShowNotice(false);
      return;
    }

    const schema =
      formData.role === "owner" ? ownerRegisterSchema : registerSchema;
    const result = schema.safeParse({
      ...formData,
      photos,
      document,
    });
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      setShowNotice(false);
      return;
    }
    setErrors({});
    login({ name: formData.name, email: formData.email, role: formData.role });
    setShowNotice(true);
  };

  const roleOpt = (active) =>
    `block cursor-pointer rounded-2xl border p-[14px_16px] transition-colors ${
      active
        ? "border-green bg-[#26241F] shadow-[inset_0_0_0_1px_#9FE870]"
        : "border-[rgba(255,255,255,0.34)]"
    }`;

  return (
    <div className="mx-auto max-w-container px-5 pt-10 pb-2 md:px-8">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto max-w-[560px] rounded-3xl border border-[rgba(255,255,255,0.08)] bg-[#1B1A17] p-6 text-[#EFE9DE] sm:p-8"
      >
        <h2 className="mb-[6px] font-display text-[32px] font-extrabold leading-[0.98] tracking-[-0.015em]">
          Create account
        </h2>
        <p className="mb-5 text-[#C9C4B8]">
          One account for booking, joining Open Matches and listing a venue.
        </p>

        <InputField
          id="name"
          name="name"
          label="Full name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="e.g. Bibek Karki"
          error={errors.name?.[0]}
        />

        <InputField
          id="email"
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          error={errors.email?.[0]}
        />

        <InputField
          id="phone"
          name="phone"
          label="Phone (Nepal)"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="e.g. 98XXXXXXXX"
          error={errors.phone?.[0]}
        />

        <div className="mb-4">
          <p className="mb-1.5 block text-sm font-bold">I am joining as</p>
          <div className="grid grid-cols-1 gap-[10px] min-[560px]:grid-cols-2">
            <label className={roleOpt(formData.role === "player")}>
              <input
                type="radio"
                name="role"
                value="player"
                checked={formData.role === "player"}
                onChange={handleChange}
                className="absolute h-px w-px opacity-0"
              />
              <b className="block text-[15px]">Player</b>
              <span className="mt-[2px] block text-[12.5px] leading-[1.4] text-[#A1A1A6]">
                I want to book and play
              </span>
            </label>
            <label className={roleOpt(formData.role === "owner")}>
              <input
                type="radio"
                name="role"
                value="owner"
                checked={formData.role === "owner"}
                onChange={handleChange}
                className="absolute h-px w-px opacity-0"
              />
              <b className="block text-[15px]">Venue owner</b>
              <span className="mt-[2px] block text-[12.5px] leading-[1.4] text-[#A1A1A6]">
                I want to list my futsal venue
              </span>
            </label>
          </div>
        </div>

        {formData.role === "owner" && (
          <>
            <p className="mb-1 mt-[2px] text-[17px] font-extrabold">
              Your venue
            </p>
            <p className="mb-[18px] text-[13.5px] text-[#C9C4B8] ">
              Tell us about the venue you want to list. We check these details
              before it goes live.
            </p>

            <InputField
              id="venue"
              name="venueName"
              label="Venue name"
              type="text"
              value={formData.venueName}
              onChange={handleChange}
              placeholder="e.g. Arena Futsal"
              error={errors.venueName?.[0]}
            />

            <InputField
              id="venueAddress"
              name="venueAddress"
              label="Venue address"
              type="text"
              value={formData.venueAddress}
              onChange={handleChange}
              placeholder="e.g. Lakeside Road, Ward 6"
              error={errors.venueAddress?.[0]}
            />

            <InputField
              id="venueCity"
              name="venueCity"
              label="City"
              type="text"
              value={formData.venueCity}
              onChange={handleChange}
              placeholder="e.g. Pokhara"
              error={errors.venueCity?.[0]}
            />

            <InputField
              id="venuePhone"
              name="venuePhone"
              label="Venue contact phone"
              type="tel"
              value={formData.venuePhone}
              onChange={handleChange}
              placeholder="e.g. 98XXXXXXXX"
              error={errors.venuePhone?.[0]}
            />

            <div className="mb-4">
              <label
                htmlFor="venueDesc"
                className="mb-1.5 block text-sm font-bold"
              >
                Short description
              </label>
              <textarea
                id="venueDesc"
                name="venueDescription"
                rows={3}
                value={formData.venueDescription}
                onChange={handleChange}
                placeholder="Tell players about your venue, e.g. full-size 5-a-side turf, floodlights, changing rooms and parking"
                className="min-h-11 w-full rounded-xl border border-[rgba(255,255,255,0.34)] bg-dark px-4 py-3 text-[15px] text-[#EFE9DE] placeholder:text-[#A1A1A6] focus:outline-2 focus:outline-green focus:outline-offset-1"
              />
              {errors.venueDescription && (
                <p className="mt-[5px] text-[13px] font-bold text-[#FF8A8A]">
                  {errors.venueDescription[0]}
                </p>
              )}
            </div>

            <div className="mb-4">
              <p className="mb-1.5 block text-sm font-bold">Venue photos</p>
              <label
                htmlFor="venuePhotos"
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-[1.5px] border-dashed border-[rgba(255,255,255,0.34)] px-4 py-[22px] text-center text-[#C9C4B8] transition-colors hover:border-green hover:bg-[#26241F]"
              >
                <Upload className="h-[26px] w-[26px] text-green" />
                <b className="text-[15px] text-[#EFE9DE]">
                  Add photos of your venue
                </b>
                <small className="text-[12.5px] text-[#A1A1A6]">
                  At least one photo of your turf or venue. You can add max five
                  photos.
                </small>
              </label>
              <input
                id="venuePhotos"
                ref={photoInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => setPhotos()}
                className="hidden"
              />
              {photos.length > 0 && (
                <div className="mt-[10px] flex items-center gap-[10px] rounded-xl bg-[#26241F] px-[14px] py-[10px] text-sm font-semibold">
                  <button
                    type="button"
                    onClick={clearPhotos}
                    className="ml-auto min-h-9 flex-none px-1.5 py-1 text-[13.5px] font-bold text-[#FF8A8A]"
                  >
                    Remove
                  </button>
                </div>
              )}
              {errors.photos && (
                <p className="mt-[5px] text-[13px] font-bold text-[#FF8A8A]">
                  {errors.photos[0]}
                </p>
              )}
            </div>

            <div className="mb-4">
              <p className="mb-1.5 block text-sm font-bold">Proof document </p>
              <label
                htmlFor="venueDoc"
                className="flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-[1.5px] border-dashed border-[rgba(255,255,255,0.34)] px-4 py-[22px] text-center text-[#C9C4B8] transition-colors hover:border-green hover:bg-[#26241F]"
              >
                <Upload className="h-[26px] w-[26px] text-green" />
                <b className="text-[15px] text-[#EFE9DE]">
                  Upload a proof document
                </b>
                <small className="text-[12.5px] text-[#A1A1A6]">
                  Business registration or PAN certificate. Image or PDF.
                </small>
              </label>
              <input
                id="venueDoc"
                ref={docInputRef}
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setDocument()}
                className="hidden"
              />
              {errors.document && (
                <p className="mt-[5px] text-[13px] font-bold text-[#FF8A8A]">
                  {errors.document[0]}
                </p>
              )}
              <p className="mt-2 text-[13px] text-[#A1A1A6]">
                We check this document before your venue goes live.
              </p>

              {document && (
                <div className="mt-[10px] flex items-center gap-[10px] rounded-xl bg-[#26241F] px-[14px] py-[10px] text-sm font-semibold">
                  <button
                    type="button"
                    onClick={clearDocument}
                    className="ml-auto min-h-9 flex-none px-1.5 py-1 text-[13.5px] font-bold text-[#FF8A8A]"
                  >
                    Remove
                  </button>
                </div>
              )}
             
            </div>
          </>
        )}

        <InputField
          id="pass"
          name="password"
          label="Password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="At least 8 characters"
          error={errors.password?.[0]}
        />

        <InputField
          id="pass2"
          name="confirmPassword"
          label="Confirm password"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Repeat your password"
          error={errors.confirmPassword?.[0]}
        />

        <button
          type="submit"
          className="min-h-11 w-full rounded-3xl bg-green px-6 py-3 text-base font-semibold text-dark transition-colors hover:bg-[#CDFFAD]"
        >
          Create account
        </button>

        {showNotice && (
          <div className="mt-4 rounded-2xl border border-[rgba(255,255,255,0.14)] border-l-4 border-l-green bg-[#1B1A17] px-4 py-[14px] text-[14.5px] text-[#EFE9DE]">
            {formData.role === "owner"
              ? "Thank you! Your venue details have been submitted. We'll review them before your venue goes live."
              : "Thank you! Your account has been created. You can now log in and book your slots."}
          </div>
        )}

        <p className="mt-[18px] text-center text-[14.5px]">
          Already have an account?{" "}
          <Link to="/login" className="font-extrabold underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
};

export default CreateAccount;
