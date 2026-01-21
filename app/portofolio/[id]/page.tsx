
import Link from 'next/link';
import Image from 'next/image';
import { arrayPorto } from '../../data/portofolio';


type Params = {
    id: string;
};


export default async function ProjectDetail({ params }: { params: Promise<Params> }) {
    const { id } = await params;
    const porto = arrayPorto.find(p => p.id === parseInt(id));


    if (!porto) return <div>Project not found</div>;


    return (
        <div className="min-h-screen bg-[#f5eee6]">
            <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
                <Link href="/portofolio" className="inline-block mb-6 text-soft-brown hover:underline">
                    ← Back to Portfolio
                </Link>
                <p className='font-semibold text-sm text-soft-brown'>{porto.category}</p>
                <h1 className="text-2xl font-bold text-gray-900">
                    {porto.name}
                </h1>

                <p className="mb-4 text-gray-700">
                    {porto.description}
                </p>

                <Image
                    alt={porto.name}
                    src={porto.image}
                    width={500}
                    height={50}
                    className=""
                    unoptimized />
            </div>
        </div>
    );
}

