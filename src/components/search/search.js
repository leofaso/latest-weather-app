import { useState } from "react";
import { AsyncPaginate } from "react-select-async-paginate";
import {GEO_API_URL,geoApiOptions} from '../../api'

const Search = ({onSearchChange})=>{
      const [search, setsearch] = useState(null);

      const loadOptions = (inputValue)=>{
        return fetch(`${GEO_API_URL}/cities?minPopulations=1000000&namePrefix=${inputValue}`,geoApiOptions)
                  .then((response) => response.json())
                 .then(data => {
        // Map API data to options
        const options = data.data.map(city => ({
          value: `${city.latitude},${city.longitude}`,
          label: `${city.city}, ${city.countryCode}`
        }));
        return { options }; // Must return object with options
      })
      .catch(error => {
        console.error(error);
        return { options: [] }; // empty array on error
      });
                  
  };

      const handleonchange = (searchData)=>{
        setsearch(searchData);
        onSearchChange(searchData);
      }

    return (
        <AsyncPaginate 
         placeholder ="search for city"
         debounceTimeout={600}
         value={search}
         onChange={handleonchange}
         loadOptions={loadOptions}
        
        
        />
    )
}

export default Search;