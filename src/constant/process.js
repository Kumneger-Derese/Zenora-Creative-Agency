import { IoMedicalOutline } from 'react-icons/io5'
import { GoNorthStar } from 'react-icons/go'
import { TiStarburstOutline } from 'react-icons/ti'
import { TbTopologyStar3 } from 'react-icons/tb'

export const processes = [
  {
    id: 1,
    title: 'Discover',
    count: '/01',
    image: GoNorthStar,
    content: 'Understand your brand, audience, and business objectives.',
    other: ['Kickoff meeting and briefing', 'Market & competator research']
  },
  {
    id: 2,
    title: 'Design',
    count: '/02',
    image: IoMedicalOutline,
    content: 'Translate strategy into compelling visuals and experiences.',
    other: ['Wireframe or low-fidelity concepts.', 'High-fidelity desgn']
  },
  {
    id: 3,
    title: 'Development',
    count: '/03',
    image: TbTopologyStar3,
    content: 'Bring the designs to the life through seamless implementation.',
    other: ['Responsive development', 'QA testing & feedback cycles']
  },
  {
    id: 4,
    title: 'Deliver',
    count: '/04',
    image: TiStarburstOutline,
    content: 'Launch and handoff, ensuring smoooth deployment and usablity.',
    other: ['Documentation and design system', 'Final asset delivery']
  }
]
