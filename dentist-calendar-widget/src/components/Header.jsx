// import {Tooth} from '../assets/Tooth.jsx';
import tooth from '../assets/dentistry-tooth.svg';

function Header() {
  return (
    <header className="bg-white border border-slate-200 rounded-lg text-slate-800 p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold flex items-center">
        <img src={tooth} alt="Tooth Icon" className="w-10 h-10" />
        <span className="ml-2">Dentist Scheduler</span>
      </h1>
    </header>
  );
}

export default Header;