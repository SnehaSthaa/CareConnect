import appointment_img from './appointment_img.png'
import header_img from './header_img.png'
import group_profiles from './group_profiles.png'
import profile_pic from './profile_pic.png'
import contact_image from './contact_image.png'
import about_image from './about_image.png'
import logo from './logo.png'
import dropdown_icon from './dropdown_icon.svg'
import menu_icon from './menu_icon.svg'
import cross_icon from './cross_icon.png'
import chats_icon from './chats_icon.svg'
import verified_icon from './verified_icon.svg'
import arrow_icon from './arrow_icon.svg'
import info_icon from './info_icon.svg'
import upload_icon from './upload_icon.png'
import stripe_logo from './stripe_logo.png'
import razorpay_logo from './razorpay_logo.png'
import doc1 from './doc1.png'
import doc2 from './doc2.png'
import doc3 from './doc3.png'
import doc4 from './doc4.png'
import doc5 from './doc5.png'
import doc6 from './doc6.png'
import doc7 from './doc7.png'
import doc8 from './doc8.png'
import doc9 from './doc9.png'
import doc10 from './doc10.png'
import doc11 from './doc11.png'
import doc12 from './doc12.png'
import doc13 from './doc13.png'
import doc14 from './doc14.png'
import doc15 from './doc15.png'
import Dermatologist from './Dermatologist.svg'
import Gastroenterologist from './Gastroenterologist.svg'
import General_physician from './General_physician.svg'
import Gynecologist from './Gynecologist.svg'
import Neurologist from './Neurologist.svg'
import Pediatricians from './Pediatricians.svg'


export const assets = {
    appointment_img,
    header_img,
    group_profiles,
    logo,
    chats_icon,
    verified_icon,
    info_icon,
    profile_pic,
    arrow_icon,
    contact_image,
    about_image,
    menu_icon,
    cross_icon,
    dropdown_icon,
    upload_icon,
    stripe_logo,
    razorpay_logo
}

export const specialityData = [
    {
        speciality: 'General physician',
        image: General_physician
    },
    {
        speciality: 'Gynecologist',
        image: Gynecologist
    },
    {
        speciality: 'Dermatologist',
        image: Dermatologist
    },
    {
        speciality: 'Pediatricians',
        image: Pediatricians
    },
    {
        speciality: 'Neurologist',
        image: Neurologist
    },
    {
        speciality: 'Gastroenterologist',
        image: Gastroenterologist
    },
]

export const doctors = [
  {
    _id: 'doc1',
    name: 'Dr.Anju Thapa',
    image: doc1,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Anju Thapa specializes in general medicine, focusing on preventive care and patient wellness for the whole family.',
    fees: 50,
    address: {
      line1: 'Newroad,Kathmandu',
      line2: 'Gwarko ,Lalitpur'
    }
  },
  {
    _id: 'doc2',
    name: 'Dr. Luna Adhikari',
    image: doc2,
    speciality: 'Gynecologist',
    degree: 'MBBS',
    experience: '3 Years',
    about: 'Dr. Luna Adhikari provides expert care in women’s health, prenatal, and reproductive wellness.',
    fees: 60,
    address: {
      line1: 'Samakhusi,Kathmandu',
      line2: 'Suryabinayak,Bhaktapur'
    }
  },
  {
    _id: 'doc3',
    name: 'Dr. Sailesh Lohani',
    image: doc3,
    speciality: 'Dermatologist',
    degree: 'MBBS',
    experience: '1 Year',
    about: 'Dr. Sailesh Lohani focuses on skin health, acne treatment, and cosmetic dermatology solutions.',
    fees: 30,
    address: {
      line1: 'Thamel,Kathmandu',
      line2: 'Patan,Lalitpur'
    }
  },
  {
    _id: 'doc4',
    name: 'Dr.Lumanti Shakya',
    image: doc4,
    speciality: 'Pediatricians',
    degree: 'MBBS',
    experience: '2 Years',
    about: 'Dr. Lumanti Shakya is dedicated to children’s health, immunizations, and growth monitoring.',
    fees: 40,
    address: {
      line1: 'Patan,Lalitpur',
      line2: 'Thimi,Bhaktapur'
    }
  },
  {
    _id: 'doc5',
    name: 'Dr. Shriya Khanal',
    image: doc5,
    speciality: 'Neurologist',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Shriya Khanal treats neurological disorders, including headaches, neuropathies, and seizures.',
    fees: 50,
    address: {
      line1: 'Gongabu,Kathmandu',
      line2: 'Koteshwor, Kathmandu'
    }
  },
  {
    _id: 'doc6',
    name: 'Dr.Nipun Shrestha',
    image: doc6,
    speciality: 'Neurologist',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Nipun Shrestha focuses on advanced brain and nerve care with personalized treatment plans.',
    fees: 50,
    address: {
      line1: 'Baneshwor,Kathmandu',
      line2: 'Satdobato,Lalitpur'
    }
  },
  {
    _id: 'doc7',
    name: 'Dr. Kabita Negi',
    image: doc7,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Kabita Negi provides comprehensive primary care and preventive health management.',
    fees: 50,
    address: {
      line1: 'Balaju,Kathmandu',
      line2: 'Baneshwor,Kathmandu'
    }
  },
  {
    _id: 'doc8',
    name: 'Dr.Anand Bist',
    image: doc8,
    speciality: 'Gynecologist',
    degree: 'MBBS',
    experience: '8 Years',
    about: 'Dr. Anand Bist specializes in women’s reproductive health, fertility, and prenatal care.',
    fees: 60,
    address: {
      line1: 'Banasthali,Kathmandu',
      line2: 'Patan,Lalitpur'
    }
  },
  {
    _id: 'doc9',
    name: 'Dr. Luna Thapa',
    image: doc9,
    speciality: 'Dermatologist',
    degree: 'MBBS',
    experience: '1 Year',
    about: 'Dr. Luna Thapa focuses on skin treatments, eczema, and cosmetic dermatology.',
    fees: 30,
    address: {
      line1: 'Suryabinayak,Bhaktapur',
      line2: 'Newroad,Kathmandu'
    }
  },
  {
    _id: 'doc10',
    name: 'Dr.Jenifer Malla',
    image: doc10,
    speciality: 'Pediatricians',
    degree: 'MBBS',
    experience: '2 Years',
    about: 'Dr. Jenifer Malla specializes in child health, nutrition guidance, and developmental care.',
    fees: 40,
    address: {
      line1: 'Baneshwor,Kathmandu',
      line2: 'Banasthali,Kathmandu'
    }
  },
  {
    _id: 'doc11',
    name: 'Dr.Manish Thapa',
    image: doc11,
    speciality: 'Neurologist',
    degree: 'MBBS',
    experience: '8 Years',
    about: 'Dr. Manish Thapa treats complex neurological conditions with precision and care.',
    fees: 50,
    address: {
      line1: 'Thapathali,Kathmandu',
      line2: 'Tokha,Kathmandu'
    }
  },
  {
    _id: 'doc12',
    name: 'Dr. Noora Pradhan',
    image: doc12,
    speciality: 'Neurologist',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Noora Pradhan focuses on brain and nerve disorders and personalized patient care.',
    fees: 50,
    address: {
      line1: 'Baneshwor,Kathmandu',
      line2: 'Thapathali,Kathmandu'
    }
  },
  {
    _id: 'doc13',
    name: 'Dr. Kovid Nepal',
    image: doc13,
    speciality: 'General physician',
    degree: 'MBBS',
    experience: '4 Years',
    about: 'Dr. Kovid Nepal provides full-spectrum general care and preventive health advice.',
    fees: 50,
    address: {
      line1: 'Jamal,Kathmandu',
      line2: 'Patan,Lalitpur'
    }
  },
  {
    _id: 'doc14',
    name: 'Dr. Ryan Manandhar',
    image: doc14,
    speciality: 'Gynecologist',
    degree: 'MBBS',
    experience: '3 Years',
    about: 'Dr. Ryan Manandhar is experienced in women’s health, prenatal care, and reproductive medicine.',
    fees: 60,
    address: {
      line1: 'Patan,Lalitpur',
      line2: 'Basundhara,kathmandu'
    }
  },
  {
    _id: 'doc15',
    name: 'Dr. Himesh Pant',
    image: doc15,
    speciality: 'Gastroenterologist',
    degree: 'MBBS',
    experience: '10 Years',
    about: 'Dr. Himesh Pant specializes in digestive health, treating liver, stomach, and intestinal disorders.',
    fees: 30,
    address: {
      line1: 'Thamel,Kathmandu',
      line2: 'Manamaiju,Kathmandu'
    }
  },
];
