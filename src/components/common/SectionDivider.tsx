import "../../styles/section-divider.css";

interface SectionDividerProps {
    title: string;
    number?: string;
}

export default function SectionDivider({
    title,
    number,
}: SectionDividerProps) {

    return (

        <div className="section-divider">

            <span className="divider-line"></span>

            <div className="divider-center">

                {number && (
                    <span className="divider-number">
                        {number}
                    </span>
                )}

                <div className="divider-dot"></div>

                <span className="divider-title">
                    {title}
                </span>

            </div>

            <span className="divider-line"></span>

        </div>

    );

}