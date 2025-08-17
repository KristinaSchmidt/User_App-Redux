import React from "react";
import { connect } from "react-redux";
import UserItem from "./UserItem";
import styles from "./styles/UserList.module.css";

function UserList({ users, filter }) {
  const q = filter.trim().toLowerCase();
  const visible = q
    ? users.filter((u) => u.name.toLowerCase().includes(q))
    : users;

  if (!visible.length) {
    return <p className={styles.empty}>User not found!</p>;
  }

  return (
    <ul className={styles.list}>
      {visible.map((u) => (
        <UserItem key={u.id} user={u} />
      ))}
    </ul>
  );
}

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export default connect(mapStateToProps)(UserList);