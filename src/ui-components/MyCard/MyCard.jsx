import React from "react";
import { cn } from "../../lib/utils";

const MyCard = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn(
        "rounded-xl border bg-card text-card-foreground shadow",
        className
      )}
      {...rest}
    />
  );
});
MyCard.displayName = "MyCard";

const MyCardHeader = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn("flex flex-col space-y-1.5 p-6", className)}
      {...rest}
    />
  );
});
MyCardHeader.displayName = "MyCardHeader";

const MyCardTitle = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn("font-semibold leading-none tracking-tight", className)}
      {...rest}
    />
  );
});
MyCardTitle.displayName = "MyCardTitle";

const MyCardDescription = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn("text-sm text-muted-foreground", className)}
      {...rest}
    />
  );
});
MyCardDescription.displayName = "MyCardDescription";

const MyCardContent = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...rest} />
  );
});
MyCardContent.displayName = "MyCardContent";

const MyCardFooter = React.forwardRef((props, ref) => {
  const { className, ...rest } = props;
  return (
    <div
      ref={ref}
      className={cn("flex items-center p-6 pt-0", className)}
      {...rest}
    />
  );
});
MyCardFooter.displayName = "MyCardFooter";

export {
  MyCard,
  MyCardHeader,
  MyCardFooter,
  MyCardTitle,
  MyCardDescription,
  MyCardContent,
};
