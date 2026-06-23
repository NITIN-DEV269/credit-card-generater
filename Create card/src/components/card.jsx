import "../App.css";

import { useState } from "react";

function Card() {
    const [UserName, setUserName] = useState("");
    const [UserAge, setAge] = useState("");
    const [UserCibil, setCibil] = useState("");
    const [UserCardDigit, setCardDigit] = useState("");
    const [UserIncome, setIncome] = useState("");
    const [Result, setResult] = useState("");
    const [Card, setCard] = useState(false);

    function Validaition() {
        const NameValue = UserName;
        const AgeValue = parseInt(UserAge);
        const CibilValue = parseInt(UserCibil);
        const DigitValue = parseInt(UserCardDigit);
        const IncomeValue = parseInt(UserIncome);

        if (
            NameValue === "" ||
            isNaN(AgeValue) ||
            isNaN(CibilValue) ||
            isNaN(DigitValue) ||
            isNaN(IncomeValue)
        ) {
            setResult("Please fill all fields");
        }
        else if (AgeValue < 18 || AgeValue > 55) {
            setResult("Not Eligible. Age must be 18 or above and less than 55");
        }
        else if (CibilValue < 700 || CibilValue > 900) {
            setResult("Not Eligible. Cibil must be greater than 700 and lower than 900");
        }
        else if (IncomeValue < 25000) {
            setResult("Not Eligible. Monthly Income must be greater than 25000rs");
        }
        else if (UserCardDigit.length !== 4) {
            setResult("Not Eligible. Card last four digit must be 4 digits");
        }
        else {
            setCard(true);
        }
    }

    function Reset() {
        setCard(false);
        setUserName("");
        setAge("");
        setIncome("");
        setCibil("")
        setCardDigit("")
        setResult("")

    }

    return (
        <>
            {!Card && (
                <div className="min-h-screen bg-[#0f0f10] flex items-center justify-center p-6 bordere">

                    <div className="w-full max-w-md border border-zinc-800 rounded-3xl p-6 bg-[#0f0f10]">

                        <div className="mb-8">
                            <h1 className="text-4xl font-semibold text-white">
                                Apply for Card
                            </h1>

                            <p className="text-zinc-500 mt-2">
                                Enter your details to continue
                            </p>
                        </div>

                        <div className="space-y-4">

                            <input
                                value={UserName}
                                onChange={(e) => setUserName(e.target.value)}
                                type="text"
                                placeholder="Full Name"
                                className=" w-full bg-[#171717] border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-zinc-500 transition-all "
                            />

                            <div className="grid grid-cols-2 gap-4">

                                <input
                                    value={UserAge}
                                    onChange={(e) => setAge(e.target.value)}
                                    type="number"
                                    placeholder="Age"
                                    className=" bg-[#171717] border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-zinc-500 "
                                />

                                <input
                                    value={UserIncome}
                                    onChange={(e) => setIncome(e.target.value)}
                                    type="number"
                                    placeholder="Income"
                                    className=" bg-[#171717] border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-zinc-500 "
                                />

                            </div>

                            <input
                                value={UserCibil}
                                onChange={(e) => setCibil(e.target.value)}
                                type="number"
                                placeholder="CIBIL Score"
                                className=" w-full bg-[#171717] border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-zinc-500 "
                            />

                            <input
                                value={UserCardDigit}
                                onChange={(e) => setCardDigit(e.target.value)}
                                type="text"
                                maxLength={4}
                                placeholder="Last 4 Digits"
                                className=" w-full bg-[#171717] border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-zinc-500 "
                            />

                            {Result && (
                                <div className="text-red-400 text-sm">
                                    {Result}
                                </div>
                            )}

                            <button
                                onClick={Validaition}
                                className=" w-full bg-white text-black py-4 rounded-2xl font-semibold hover:opacity-90 transition"
                            >
                                Generate Card
                            </button>

                        </div>

                    </div>

                </div>
            )}
            {Card && (
                <>
                    <div className="w-full flex justify-center">
                        <a href="#" className="hover-3d my-12 mx-2 cursor-pointer">
                            <div className="card w-96 bg-black text-white bg-[radial-gradient(circle_at_bottom_left,#ffffff04_35%,transparent_36%),radial-gradient(circle_at_top_right,#ffffff04_35%,transparent_36%)] bg-size-[4.95em_4.95em]">
                                <div className="card-body">
                                    <div className="flex justify-between mb-10">
                                        <div className="font-bold">BANK OF INDIA</div>
                                        <div className="text-5xl opacity-10">❁</div>
                                    </div>

                                    <div className="text-lg mb-4 opacity-40">
                                        0210 8820 1150 {UserCardDigit}
                                    </div>

                                    <div className="flex justify-between">
                                        <div>
                                            <div className="text-xs opacity-20">CARD HOLDER</div>
                                            <div>{UserName}</div>
                                        </div>

                                        <div>
                                            <div className="text-xs opacity-20">EXPIRES</div>
                                            <div>29/08</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                            <div></div>
                        </a>
                    </div>

                    <div className="block flex items-center justify-center">
                        <button
                            onClick={Reset}
                            className="px-4 py-3 mb-4 rounded-full bg-white text-black font-bold text-lg shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:from-pink-600 hover:to-purple-600 active:scale-95"
                        >
                            Regenerate
                        </button>
                    </div>
                </>
            )}
        </>
    );
}

export default Card;
