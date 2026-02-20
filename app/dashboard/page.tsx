import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";

export default async function Dashboard() {
    const user = await currentUser();

    return (
        <div className="w-screen min-h-screen bg-white relative overflow-hidden py-12 px-4 flex flex-col items-center justify-center">
            {/* Background accent stripes - neo-brutalist pattern */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 border-8 border-black transform translate-x-32 -translate-y-32" />
                <div className="absolute bottom-0 left-0 w-72 h-72 border-8 border-yellow-300 transform -translate-x-24 translate-y-24" />
            </div>

            <div className="relative z-10 w-full max-w-2xl px-4 flex flex-col gap-8">
                {/* Header Section */}
                <div className="flex justify-between items-center border-4 border-black p-6 bg-white shadow-[8px_8px_0px_#000000]">
                    <h1 className="text-3xl md:text-5xl font-black uppercase text-black tracking-tighter mb-0">
                        Dashboard
                    </h1>

                    <div className="border-4 border-black shadow-[4px_4px_0px_#FBBF24] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#FBBF24] transition-all bg-white p-1 flex items-center justify-center cursor-pointer">
                        <UserButton
                            appearance={{
                                elements: {
                                    avatarBox: "w-10 h-10 rounded-none border-2 border-black",
                                    userButtonTrigger: "rounded-none focus:shadow-none focus:ring-0",
                                    userButtonPopoverCard: "border-4 border-black rounded-none shadow-[8px_8px_0px_#000000] bg-white",
                                    userButtonPopoverActionButton: "hover:bg-yellow-300 rounded-none text-black font-bold font-mono transition-none",
                                    userButtonPopoverActionButtonText: "text-black",
                                    userButtonPopoverFooter: "hidden"
                                }
                            }}
                        />
                    </div>
                </div>

                {/* Content Section */}
                <div className="border-4 border-black p-8 bg-white shadow-[8px_8px_0px_#000000] flex flex-col gap-6">
                    <h2 className="text-2xl font-black uppercase text-black">
                        Welcome back{user?.firstName ? `, ${user.firstName}` : ''}!
                    </h2>

                    <div className="font-mono text-lg text-black bg-yellow-300 p-6 border-2 border-black flex flex-col gap-4">
                        <p className="font-black uppercase border-b-4 border-black pb-2 text-xl">User Intel:</p>
                        <div className="flex flex-col gap-3">
                            <div className="flex flex-col">
                                <span className="text-sm font-bold uppercase tracking-wider">Account Name</span>
                                <span className="text-xl bg-white border-2 border-black px-3 py-1 mt-1 inline-block w-fit">
                                    {user?.firstName} {user?.lastName}
                                </span>
                            </div>

                            <div className="flex flex-col">
                                <span className="text-sm font-bold uppercase tracking-wider">Primary Email</span>
                                <span className="text-xl bg-white border-2 border-black px-3 py-1 mt-1 break-all w-fit">
                                    {user?.emailAddresses[0]?.emailAddress || 'N/A'}
                                </span>
                            </div>

                            {/* <div className="flex flex-col">
                                <span className="text-sm font-bold uppercase tracking-wider">Clerk User ID</span>
                                <span className="text-base bg-white border-2 border-black px-3 py-1 mt-1 break-all w-fit">
                                    {user?.id}
                                </span>
                            </div> */}
                        </div>
                    </div>

                    <p className="font-mono text-base text-black border-2 border-black p-4 bg-gray-50">
                        You've successfully authenticated via clerkAuth. Click on your profile picture in the top right to manage your account or sign out.
                    </p>
                </div>
            </div>
        </div>
    );
}
