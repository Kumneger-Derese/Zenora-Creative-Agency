import {BsFillStarFill} from 'react-icons/bs'
import Line from './Line'
import {awardsData} from "../constant/awards.js";

const Awards = () => {
    return (
        <div className='mb-32 flex flex-col'>
            {/* Awwards Header */}
            <div className='flex items-start flex-col sm:flex-row gap-4'>
                <p className='flex-1/4 text-stone-500 flex gap-x-1 items-center'>
                    <BsFillStarFill size={10} color='white'/> About Zexora
                </p>

                <div className='flex-3/4 flex flex-col'>
                    <h1 className='text-stone-500 font-bold text-5xl'>
                        World-Class <span className='text-stone-50'>Awards</span>
                    </h1>

                    <div className='self-end flex flex-col gap-y-8 sm:flex-row items-center gap-x-8 mt-12'>
                        <Line className='w-64 bg-primary h-0.5'/>

                        <div className='text-stone-500'>
                            <div className='sm:text-center text-right '>
                                At Nexora Agency, our{' '}
                                <span className='text-stone-50'>projects </span> <br className={'hidden sm:block'}/>
                                are more than just{' '}
                                <span className='text-stone-50'>visuals</span> <Line
                                className={'w-8 bg-stone-500 h-1 align-middle inline-flex items-center mx-1'}/> they're
                                stratrgic, <span className='text-stone-50'>impactful</span>{' '}
                                <br className={'hidden sm:block'}/> and driven by results, we{' '}
                                <span className='text-stone-50'>transform</span> vision into
                                value.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Award list */}
            <section className='overflow-x-auto lg:px-12 mt-12'>
                <table className={'table-auto text-left w-full flex flex-col '}>
                    <thead>
                    <tr className={'text-stone-500 uppercase flex px-2 tracking-wider'}>
                        <th className={'pb-3 w-2/5 font-medium'}>Award</th>
                        <th className={'pb-3 w-2/5 font-medium'}>Nomination</th>
                        <th className={'pb-3 w-1/5 font-medium'}>Year</th>
                    </tr>
                    </thead>

                    <tbody className={'flex flex-col gap-y-4 text-stone-400'}>
                    {
                        awardsData.map((data) => (
                            <tr key={data.id} className={'bg-base hover:text-primary hover:translate-x-1 duration-300 transition flex items-center rounded-md px-4'}>
                                <td className={'py-3 w-2/5 pr-4 '}>{data.award}</td>
                                <td className={'py-3 w-2/5 pr-4'}>{data.nomination}</td>
                                <td className={'py-3 w-1/5 pr-4'}>{data.year}</td>
                            </tr>
                        ))
                    }
                    </tbody>

                </table>
            </section>
        </div>
    )
}
export default Awards
