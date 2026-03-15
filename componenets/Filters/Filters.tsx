import { FiltersProps } from "@/types/car";
import css from "./Filters.module.css";


const Filters = ({
  brands,
  brand,
  rentalPrice,
  minMileage,
  maxMileage,
  onBrandChange,
  onPriceChange,
  onMinMileageChange,
  onMaxMileageChange,
  onSearch,
}: FiltersProps) => {
  return (
    <div className={css.filters}>
      <div className={css.field}>
        <label className={css.label} htmlFor="brand">
          Car brand
        </label>
        <select
          id="brand"
          name="brand"
          className={css.select}
          value={brand}
          onChange={(e) => onBrandChange(e.target.value)}
        >
          <option value="">Choose a brand</option>
          {brands.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className={css.field}>
        <label className={css.label} htmlFor="rentalPrice">
          Price / 1 hour
        </label>
        <select
          id="rentalPrice"
          name="rentalPrice"
          className={css.select}
          value={rentalPrice}
          onChange={(e) => onPriceChange(e.target.value)}
        >
          <option value="">Choose a price</option>
          <option value="30">30</option>
          <option value="40">40</option>
          <option value="50">50</option>
          <option value="60">60</option>
          <option value="70">70</option>
          <option value="80">80</option>
        </select>
      </div>

      <div className={css.field}>
        <label className={css.label} htmlFor="minMileage">
          Car mileage / km
        </label>
        <div className={css.mileageGroup}>
          < div className={css.inputWrap}>
            <span className={css.prefix}>From</span>
            <input
            id="minMileage"
            className={css.input}
            type="number"
            value={minMileage}
            onChange={(e) => onMinMileageChange(e.target.value)}
            />
            </div>
          <div className={css.inputWrap}>
            <span className={css.prefix}>To</span>
          <input
            id="maxMileage"
            className={css.input}
              type="number"
              placeholder="y"
            value={maxMileage}
            onChange={(e) => onMaxMileageChange(e.target.value)}
            />
             </div>
          </div> 
      </div>
      <button type="button" className={css.button} onClick={onSearch}>
        Search
      </button>
    </div>
  );
};

export default Filters;