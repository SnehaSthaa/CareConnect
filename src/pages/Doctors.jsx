import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter,setShowFilter]=useState(false)
  const navigate = useNavigate();
  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  return (
    <div className="p-5">
      <p className="text-gray-600 mb-5">Browse through the doctors specialist.</p>
      <div className="flex flex-col sm:flex-row gap-6">
        <button className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? "bg-[#5f6FFF]":""}`} onClick={()=>setShowFilter(prev=> !prev)}>Filters</button>
        
        {/* Sidebar */}
        <div className={`flex flex-col gap-4 text-sm text-gray-600 sm:w-1/4 ${showFilter ? "flex":"hidden sm:flex"}`}>
          <p
            onClick={() =>
              speciality === 'General physician'
                ? navigate('/doctors')
                : navigate('/doctors/General physician')
            }
            className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer transition-all ${
              speciality === 'General physician' ? 'bg-indigo-100 text-black' : ''
            }`}
          >
            General physician
          </p>

          <p
            onClick={() =>
              speciality === 'Gynecologist' ? navigate('/doctors') : navigate('/doctors/Gynecologist')
            }
            className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer transition-all ${
              speciality === 'Gynecologist' ? 'bg-indigo-100 text-black' : ''
            }`}
          >
            Gynecologist
          </p>

          <p
            onClick={() =>
              speciality === 'Dermatologist' ? navigate('/doctors') : navigate('/doctors/Dermatologist')
            }
            className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer transition-all ${
              speciality === 'Dermatologist' ? 'bg-indigo-100 text-black' : ''
            }`}
          >
            Dermatologist
          </p>

          <p
            onClick={() =>
              speciality === 'Pediatricians' ? navigate('/doctors') : navigate('/doctors/Pediatricians')
            }
            className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer transition-all ${
              speciality === 'Pediatricians' ? 'bg-indigo-100 text-black' : ''
            }`}
          >
            Pediatricians
          </p>

          <p
            onClick={() =>
              speciality === 'Neurologist' ? navigate('/doctors') : navigate('/doctors/Neurologist')
            }
            className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer transition-all ${
              speciality === 'Neurologist' ? 'bg-indigo-100 text-black' : ''
            }`}
          >
            Neurologist
          </p>

          <p
            onClick={() =>
              speciality === 'Gastroenterologist' ? navigate('/doctors') : navigate('/doctors/Gastroenterologist')
            }
            className={`pl-3 py-2 pr-4 border border-gray-300 rounded cursor-pointer transition-all ${
              speciality === 'Gastroenterologist' ? 'bg-indigo-100 text-black' : ''
            }`}
          >
            Gastroenterologist
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="sm:w-3/4 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4 gap-y-6">
          {filterDoc.map((item, index) => (
            <div
              key={index}
              onClick={() => navigate(`/appointment/${item._id}`)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-lg transition-all duration-300"
            >
              <img className="w-full h-48 object-cover bg-blue-50" src={item.image} alt={item.name} />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-green-500">
                  <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium">{item.name}</p>
                <p className="text-gray-600 text-sm">{item.speciality}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
