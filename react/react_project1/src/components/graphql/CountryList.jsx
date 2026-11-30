import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";

// write a GraphQL query that asks for names and codes for all countries
const LIST_COUNTRIES = gql`
  {
    countries {
      name
      code
      currency
      capital
    }
  }
`;

export default function CountryList() {
    const { data, loading, error } = useQuery(LIST_COUNTRIES);
    console.log(data)

    if (loading || error) {
        return <p>{error ? error.message : 'Loading...'}</p>;
    }

    return <>
        <h3>Country List Using GraphQL</h3>

        <table className="table table-bordered">
            <tbody>
                {data.countries.map(country => {
                    return <tr key={country.code}>
                        <td>{country.code}</td>
                        <td>{country.name}</td>
                        <td>{country.currency}</td>
                        <td>{country.capital}</td>
                    </tr>
                })}
            </tbody>
        </table>
    </>
}
