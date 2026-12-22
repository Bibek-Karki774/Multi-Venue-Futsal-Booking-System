import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Upload } from "lucide-react";
import { useAuth } from "../../store/auth";
import InputField from "../../components/ui/InputField";
import { toast } from "react-toastify";
import { registerUser } from "../../api/auth";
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
  });
  const [photos, setPhotos] = useState([]);
  const [document, setDocument] = useState(null);
  const [errors, setErrors] = useState({});
  const { login } = useAuth();
  const photoInputRef = useRef(null);
  const docInputRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const clearDocument = () => {};

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: ["Passwords do not match."] });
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

      return;
    }
    setErrors({});

    try {
      const data = new FormData();
      data.append("fullName", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("password", formData.password);
      data.append("role", formData.role === "owner" ? "venueOwner" : "player");
      if (formData.role === "owner") {
        data.append("venueName", formData.venueName);
        data.append("venueAddress", formData.venueAddress);
        data.append("venueCity", formData.venueCity);
        data.append("venuePhone", formData.venuePhone);
      }
      if (document) data.append("document", document);

      await registerUser(data);
      toast.success("Account created successfully!");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Registration failed. Try again.",
      );
    }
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
                onChange={(e) => setDocument(e.target.files[0])}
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
                <div className="mt-[10px] rounded-xl bg-[#26241F] px-[14px] py-[10px] text-sm">
                  {document.type.startsWith("image/") ? (
                    <img
                      src={URL.createObjectURL(document)}
                      alt="Proof document"
                      className="mb-2 max-h-40 rounded-lg object-cover"
                    />
                  ) : (
                    <p className="font-bold">PDF selected</p>
                  )}
                  <p className="text-white/70">
                    {document.name} ({Math.round(document.size / 1024)} KB)
                  </p>
                  <button
                    type="button"
                    onClick={() => setDocument(null)}
                    className="mt-1 text-[13.5px] font-bold text-[#FF8A8A]"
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
