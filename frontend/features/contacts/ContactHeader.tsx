import { Button } from "components/Buttons/Button";
import eka from "../../assets/eka.jpeg"
import { Edit } from 'lucide-react';

export function ContactHeader() {
    return (
        <section>
            <div className="flex p-7 max-w-6xl mx-auto justify-center items-center group gap-4 mt-4 bg-warm-surface rounded-2xl">
                <div>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="mb-7">
                            <h2 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-warm-accent">
                                Ekatherina Vega
                                <span className="ml-2 text-sm dark:text-stone-400">(20 years old)</span>
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400">
                                Heyyo
                            </p>
                        </div>
                        <div className="flex justify-end items-start">
                            <Button onClick={() => { }} icon={<Edit className="w-4 h-4" />} text="Edit"/>
                        </div>
                    </div>

                    <div className=" flex flex-wrap gap-3 text-xs">
                        <span className="bg-stone-800 rounded-full px-4 py-2 font-medium mb-3 cursor-pointer">
                            Discord
                        </span>
                        <span className="bg-stone-800 rounded-full px-4 py-2 font-medium mb-3 cursor-pointer">
                            +
                        </span>
                    </div>

                    <div className="mb-12.5"></div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="mb-6">
                            <img className="rounded-2xl w-2/3 object-cover" src={eka} alt="Bordered avatar" />
                        </div>
                        <div className=" w-2/3">
                            <div className="flex flex-col gap-3">
                                <span className="font-medium text-xl text-gray-900 dark:text-warm-text mb-3">Description</span>
                                <div className="text-gray-500 dark:text-gray-400 w-full">
                                    <p>
                                        Ekatherina is a software engineer with 5 years of experience in full-stack development. She has a strong background in React and Node.js, and has worked on several high-profile projects in the tech industry.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                        <div>
                            <p className="text-gray-500 dark:text-gray-400">
                                ekatherina.vega@example.com
                            </p>
                            <p className="text-gray-500 dark:text-gray-400">
                                +1 (555) 123-4567
                            </p>
                        </div>
                        <div className="flex justify-center w-2/3 mx-auto">
                            <div className="flex flex-col gap-3">

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}