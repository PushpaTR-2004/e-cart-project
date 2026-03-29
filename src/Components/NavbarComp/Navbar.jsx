import { Link } from 'react-router-dom'
import { CiSearch } from "react-icons/ci";
import Logo from './pages/Logo';
import Menu from './pages/Menu';


export default function Navbar({ search, setSearch }) {

    return (
        <nav >
            <div className='w-full h-25 text-lg uppercase tracking-wide 
                font-semibold bg-black px-8 flex justify-between items-center text-white'>

                <div className="left-nav">
                    <Logo />
                </div>
                <div>
                    <Menu search={search} setSearch={setSearch} />
                </div>
            </div>
           

        </nav>
    )
}
