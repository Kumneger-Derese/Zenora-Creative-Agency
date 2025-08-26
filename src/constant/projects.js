import { CiHospital1 } from 'react-icons/ci'
import Project1 from '../assets/projects/project1.png'
import Project2 from '../assets/projects/project2.png'
import Project3 from '../assets/projects/project3.png'
import { FaShippingFast } from 'react-icons/fa'
import { TbSmartHome } from 'react-icons/tb'
import { LiaBookMedicalSolid } from 'react-icons/lia'
import { IoMedical, IoMedicalOutline } from 'react-icons/io5'
import { FaKitMedical } from 'react-icons/fa6'

export const projects = [
  {
    id: 1,
    icon: FaKitMedical,
    title: 'Instacure Health',
    content: `We're committed to delivering trusted, compassionate, and modern healthcare solutions for every stage of life.`,
    image: Project1,
    details: {
      url: 'www.instacure.com',
      publishedAt: '2025',
      industry: 'Medical Industry'
    }
  },
  {
    id: 2,
    icon: TbSmartHome,
    title: 'Smart Home Application',
    content: `Smart Home is your all-in-one app to controll, automate and monitor every corner of your home.`,
    image: Project2,
    details: {
      url: 'www.smarthome.com',
      publishedAt: '2024',
      industry: 'Technology'
    }
  },
  {
    id: 3,
    icon: FaShippingFast,
    title: 'Ecologist Shipment Website',
    content: `Our shipment platform is built to move your goods with speed, protection, and transparency. Whether you are shipping locally and globally.`,
    image: Project3,
    details: {
      url: 'www.ecologist.com',
      publishedAt: '2025',
      industry: 'Shipment Industry'
    }
  }
]
