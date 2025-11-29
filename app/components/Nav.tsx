import Link from "next/link";

export default function Nav() {
    return (

        <nav className="flex items-center justify-center w-full gap-[20px] border-b min-h-[50px]">

            <Link href={'/'}>
                home
            </Link>

            <Link href={'/game'}>
                game
            </Link>

        </nav>

    )
}