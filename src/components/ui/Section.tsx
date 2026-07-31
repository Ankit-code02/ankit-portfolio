import type { ReactNode } from "react";
import Container from "./Container";

type Props = {
    id?: string;
    children: ReactNode;
};

export default function Section({ id, children }: Props) {
    return (
        <section id={id} className="py-24">
            <Container>{children}</Container>
        </section>
    );
}