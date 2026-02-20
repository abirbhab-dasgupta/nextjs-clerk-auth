import { SignIn } from '@clerk/nextjs'

export default function Page() {
    return (
        <div className="w-screen min-h-screen flex items-center justify-center bg-white relative overflow-hidden py-12">
            {/* Background accent stripes - neo-brutalist pattern */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-96 h-96 border-8 border-black transform translate-x-32 -translate-y-32" />
                <div className="absolute bottom-0 left-0 w-72 h-72 border-8 border-yellow-300 transform -translate-x-24 translate-y-24" />
            </div>

            <div className="relative z-10 w-full max-w-md px-4">
                <SignIn
                    appearance={{
                        elements: {
                            card: "border-4 border-black rounded-none shadow-[8px_8px_0px_#000000] bg-white w-full",
                            headerTitle: "font-black uppercase text-2xl tracking-tight text-black",
                            headerSubtitle: "font-mono font-bold text-black uppercase",
                            socialButtonsBlockButton: "border-2 border-black rounded-none shadow-[4px_4px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#000000] transition-all mb-2",
                            socialButtonsBlockButtonText: "font-bold text-black uppercase",
                            dividerLine: "bg-black h-1",
                            dividerText: "font-mono font-bold text-black uppercase",
                            formFieldLabel: "font-bold text-black uppercase",
                            formFieldInput: "border-2 border-black rounded-none shadow-[4px_4px_0px_#000000] focus:ring-0 focus:border-black font-mono text-black",
                            formButtonPrimary: "bg-black text-white border-2 border-black rounded-none shadow-[4px_4px_0px_#FBBF24] hover:shadow-[2px_2px_0px_#FBBF24] hover:translate-x-0.5 hover:translate-y-0.5 transition-all uppercase font-bold text-lg py-3 mt-2",
                            footerActionText: "font-bold text-black uppercase",
                            footerActionLink: "font-black text-yellow-500 hover:text-black hover:underline uppercase",
                            identityPreviewText: "font-mono font-bold text-black",
                            identityPreviewEditButtonIcon: "text-black",
                            formFieldInputShowPasswordButton: "text-black",
                            formFieldSuccessText: "font-bold text-green-600 font-mono",
                            formFieldErrorText: "font-bold text-red-600 font-mono",
                            alertText: "font-bold font-mono text-black",
                            alert: "border-2 border-black rounded-none",
                        },
                    }}
                />
            </div>
        </div>
    );
}
