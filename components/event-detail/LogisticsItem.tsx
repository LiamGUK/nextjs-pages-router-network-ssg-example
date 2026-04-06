import classes from "./LogisticsItem.module.css";

interface LogisticsItemProps {
  icon: () => React.ReactNode;
  children: React.ReactNode;
}

function LogisticsItem(props: LogisticsItemProps) {
  const { icon: Icon } = props;

  return (
    <li className={classes.item}>
      <span className={classes.icon}>
        <Icon />
      </span>
      <span className={classes.content}>{props.children}</span>
    </li>
  );
}

export default LogisticsItem;
