  import { useForm } from "react-hook-form";
  import { yupResolver } from "@hookform/resolvers/yup";
  import * as yup from "yup";
  import { useNavigate } from "react-router-dom";
  import "../../assests/css/Home/student.css";
  import { toast } from "react-toastify";
  import "react-toastify/dist/ReactToastify.css";
  import { useLocation } from "react-router-dom";
  import { useEffect, useState } from "react";
  import { Country, State, City } from "country-state-city";
  import Select from "react-select";
  import Inputform from "../../components/hookfield/Inputform";
  import SelectWrapper from "../../components/hookfield/SelectWrapper";
  import Radioform from "../../components/hookfield/Radioform";
  import Checkboxform from "../../components/hookfield/Checkboxform";

  const schema = yup.object().shape({
    name: yup.string().required("Name is required"),
    dob: yup.string().required("Date of Birth is required"),
    father: yup.string().required("Fathername is required"),
    address: yup.string().required("Address is required"),
    pincode: yup
      .string()
      .required("Pincode is required")
      .matches(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit pincode"),
    gender: yup.string().required("Gender is required"),
    city: yup.string().required("Please select a city"),
    country: yup.string().required("Enter a Country"),
    state: yup.string().required("Enter a State"),
    language: yup.array().min(1, "Select atleast one language"),
    email: yup
      .string()
      .required("Email is required")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Enter a valid email address"),
    age: yup
      .number()
      .typeError("Age must be a number")
      .positive("Age must be positive")
      .integer("Age must be an integer")
      .required("Age is required"),
  });

  export default function Studentlogin() {
    const navigate = useNavigate();
    const location = useLocation();
    const editData = location.state?.formData;
    const editIndex = location.state?.editIndex;

    const [selectedCountry, setSelectedCountry] = useState(null);
    const [selectedState, setSelectedState] = useState(null);
    const [selectedCity, setSelectedCity] = useState(null);

    const countryOptions = Country.getAllCountries().map((country) => ({
      value: country.isoCode,
      label: country.name,
    }));

    const stateOptions = selectedCountry
      ? State.getStatesOfCountry(selectedCountry.value).map((state) => ({
          value: state.isoCode,
          label: state.name,
        }))
      : [];

    const cityOptions = selectedState
      ? City.getCitiesOfState(selectedCountry.value, selectedState.value).map(
          (city) => ({
            value: city.name,
            label: city.name,
          })
        )
      : [];

    const defaultFormValues = {
      name: "",
      dob: "",
      father: "",
      pincode: "",
      gender: "",
      city: "",
      address: "",
      country: "",
      state: "",
      language: [],
      email:"",
      age:""
    };

    const {
      control,
      handleSubmit,
      reset,
      setValue,
      trigger,
      formState: { errors },
    } = useForm({
      resolver: yupResolver(schema),
      defaultValues: editData || defaultFormValues,
    });

    useEffect(() => {
      if (editData) {
        Object.entries(editData).forEach(([key, value]) => {
          setValue(key, value);
        });
      }
    }, [editData,setValue]);

    const onsubmit = (data) => {
      let storeddata = JSON.parse(localStorage.getItem("formval")) || [];

      if (editIndex !== undefined) {
        storeddata[editIndex] = data;
      } else {
        storeddata.push(data);
      }

      localStorage.setItem("formval", JSON.stringify(storeddata));
      toast.success("Form Submitted....");
      navigate("/table");
      reset();
    };

    const countryvalue = [
        {label: "India", value: "india"},
        {label: "USA", value: "usa"},
        {label: "UK", value: "uk"}
    ];
      const statevalue = [
        {label: "Tamil Nadu", value: "tamil Nadu"},
        {label: "Kerala", value: "kerala"},
        {label: "Karnataka", value: "karnataka"}
    ];
    const cityvalue = [
        {label: "Chennai", value: "chennai"},
        {label: "Karur", value: "karur"},
        {label: "Cuddalore", value: "cuddalore"}
    ];
    const gendervalue = [
      {label:"Male" , value:"male"},
      {label:"Female", value:"female"}
    ];

    const langvalue = [
      {label:"Tamil" , value:"tamil"},
      {label:"English", value:"englih"},
      {label:"Hindi", value:"hindi"}
    ];


    return (
      <div className="form">
        <h1>STUDENT FORM</h1>
        {/* <form action="" onSubmit={handleSubmit(onsubmit)}>
          <div className="name">
            <label htmlFor="name">
              Student Name<span className="star">*</span>
            </label>
            <br />
            <input
              {...register("name")}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p>{errors.name.message}</p>}
          </div>
          <div className="second-row">
            <div className="dob">
              <label htmlFor="dob">
                Date of Birth<span className="star">*</span>
              </label>
              <br />
              <input
                type="date"
                {...register("dob")}
                className={errors.dob ? "input-error" : ""}
              />
              {errors.dob && <p>{errors.dob.message}</p>}
            </div>
            <div className="father-name">
              <label htmlFor="father-name">
                Father Name<span className="star">*</span>
              </label>
              <br />
              <input
                {...register("fathername")}
                className={errors.fathername ? "input-error" : ""}
              />
              {errors.fathername && <p>{errors.fathername.message}</p>}
            </div>
          </div>
          <div className="age">
            <label htmlFor="age">
              Age<span className="star">*</span>
            </label>
            <br />
            <input type = "number"
              {...register("age")}
              className={errors.age ? "input-error" : ""}
            />
            {errors.age && <p>{errors.age.message}</p>}
          </div>
          <div className="email">
            <label htmlFor="email">
              Email Address<span className="star">*</span>
            </label>
            <br />
            <input
              {...register("email")}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p>{errors.email.message}</p>}
          </div>
          <div className="address">
            <label htmlFor="address">
              Address<span className="star">*</span>
            </label>
            <br />
            <input
              {...register("address")}
              className={errors.address ? "input-error" : ""}
            />
            {errors.address && <p>{errors.address.message} </p>}
          </div>
          <div className="second-row">
            <div className="country">
              <label htmlFor="country">
                Country<span className="star">*</span>
              </label>
              <br />
              <Select
                name="country"
                id="country"
                options={countryOptions}
                placeholder="Select Country"
                onChange={(val) => {
                  setSelectedCountry(val);
                  setSelectedState(null);
                  setSelectedCity(null);
                  setValue("country", val.label);
                  trigger("country");
                }}
              />
              {errors.country && <p>{errors.country.message}</p>}
            </div>
            <div className="state">
              <label htmlFor="state">
                State<span className="star">*</span>
              </label>
              <br />
              <Select
                options={stateOptions}
                placeholder="Select State"
                onChange={(val) => {
                  setSelectedState(val);
                  setSelectedCity(null);
                  setValue("state", val.label);
                  trigger("state");
                }}
                isDisabled={!selectedCountry}
              />
              {errors.state && <p>{errors.state.message}</p>}
            </div>
          </div>
          <div className="city">
            <label htmlFor="city">
              City<span className="star">*</span>
            </label>
            <br />
            <Select
              options={cityOptions}
              placeholder="Select City"
              onChange={(val) => {
                setSelectedCity(val);
                setValue("city", val.label);
                trigger("city");
              }}
              isDisabled={!selectedState}
            />
            {errors.city && <p>{errors.city.message} </p>}
          </div>
          <div className="pincode">
            <label htmlFor="pincode">
              Pincode<span className="star">*</span>
            </label>
            <br />
            <input type = "number"
              {...register("pincode")}
              className={errors.pincode ? "input-error" : ""}
            />
            {errors.pincode && <p>{errors.pincode.message}</p>}
          </div>
          <div className="second-row">
            <div className="gender">
              <label>
                Gender<span className="star">*</span>
              </label>
              <br />
              <label>
                <input type="radio" value="male" {...register("gender")} /> Male
              </label>
              <label>
                <input type="radio" value="female" {...register("gender")} />{" "}
                Female
              </label>
              {errors.gender && <p>{errors.gender.message}</p>}
            </div>
            <div className="language">
              <label>
                Language<span className="star">*</span>
              </label>
              <br />
              <label>
                <input type="checkbox" value="Tamil" {...register("language")} />{" "}
                Tamil
              </label>
              <label>
                <input
                  type="checkbox"
                  value="English"
                  {...register("language")}
                />{" "}
                English
              </label>
              <label>
                <input type="checkbox" value="Hindi" {...register("language")} />{" "}
                Hindi
              </label>
              {errors.language && <p>{errors.language.message}</p>}
            </div>
          </div>
          <div className="btn">
            <button type="submit">Submit</button>
          </div>
        </form> */}
        <form action="" onSubmit={handleSubmit(onsubmit)}>
          <Inputform
            label="Student Name"
            name="name"
            type="text"
            control={control}
            error={errors.name}
          />
          <Inputform
            label="DateofBirth"
            name="dob"
            type="date"
            control={control}
            error={errors.dob}
          />
          <Inputform
            label="Age"
            name="age"
            type="number"
            control={control}
            error={errors.age}
          />
          <Inputform
            label="Email"
            name="email"
            type="text"
            control={control}
            error={errors.email}
          />
          <Inputform
            label="Father Name"
            name="father"
            type="text"
            control={control}
            error={errors.father}
          />
          <Inputform
            label="Address"
            name="address"
            type="text"
            control={control}
            error={errors.address}
          />

          <SelectWrapper
            label="Country"
            name="country"
            control={control}
            error={errors.country}
            options={countryvalue}
          />
          <SelectWrapper
            label="state"
            name="state"
            control={control}
            error={errors.state}
            options={statevalue}
          />
          <SelectWrapper
            label="City"
            name="city"
            control={control}
            error={errors.city}
            options={cityvalue}
          />
          <Inputform
            label="Pincode"
            name="pincode"
            type="number"
            control={control}
            error={errors.pincode}
          />
          <Radioform 
            label="Gender"
            name="gender"
            type="radio"
            control={control}
            error={errors.gender}
            options={gendervalue}

          />
          <Checkboxform 
            label="Language"
            name="language"
            type="checkbox"
            control={control}
            error={errors.language}
            options={langvalue}
          />

          <div className="btn">
            <button type="submit" className="btn">Submit</button>
          </div>
        </form>
      </div>
    );
  }
