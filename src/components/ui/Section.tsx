import clsx from "clsx";
import { Container } from "./Container";

type Props = React.ComponentProps<"section"> & { containerClassName?: string };

/** Common parent for page sections: vertical rhythm + Container. */
export function Section({ className, containerClassName, children, ...props }: Props) {
  return (
    <section className={clsx("relative py-12 lg:py-16", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
