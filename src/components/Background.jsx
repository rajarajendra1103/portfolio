import { motion as Motion } from 'framer-motion';

const Background = () => {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden bg-dark">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            <Motion.div
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1],
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-0 w-[500px] h-[500px] bg-neon-blue/20 rounded-full blur-[100px]"
            />

            <Motion.div
                animate={{
                    x: [0, -100, 0],
                    y: [0, 100, 0],
                    scale: [1, 1.5, 1],
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-neon-purple/20 rounded-full blur-[120px]"
            />

            <Motion.div
                animate={{
                    x: [0, 50, 0],
                    y: [0, 50, 0],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-pink/10 rounded-full blur-[150px]"
            />
        </div>
    );
};

export default Background;
