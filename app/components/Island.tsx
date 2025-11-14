import Image from 'next/image';

export default function Island() {
    return (
        <div>
            <Image
            src="/island.png"
            alt="Island"
            width={300}
            height={300}
            className="animate-float"
            />
        </div>
    );
}