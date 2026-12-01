import { useContext } from 'react';
import { UserContext } from '../../context/userContext';
import { ThemeContext } from '../../context/themeContext';
import CounterDemo1 from '../counter/CounterDemo1';
import CountryList from '../graphql/CountryList';
import StarRating from '../assignments/StarRating';
import folderInfo from '../assignments/folder_data.json';
import Folder from '../assignments/Folder';
import Autocomplete from '../assignments/Autocomplete';
import TrafficLight from '../assignments/TrafficLight';
import ShoppingCart from '../assignments/ShoppingCart';
import OTP from '../assignments/OTP';


export default function Home() {
  // const userContext = useContext(UserContext);  // use the context
  // const themeContext = useContext(ThemeContext);  // use the context

  const api_url = import.meta.env.VITE_API_URL;

  return <>
    <div>Home Component</div>
    {/* <div>Logged in User: {userContext.user.name}</div>
    <div>Theme: {themeContext.theme}</div> */}
    {/* <CounterDemo/> */}
    {/* <ToDoList/> */}
    {/* <UseReducerDemo/> */}
    {/* <CounterDemo1/> */}
    {/* <CountryList/> */}
    {/* <StarRating /> */}
    {/* <Folder folderInfo={folderInfo} /> */}
    {/* <Autocomplete/> */}
    {/* <TrafficLight/> */}
    {/* <ShoppingCart/> */}
    <OTP/>
  </>
}
