import { connect } from "react-redux";
import { setFilter } from "../redux/actions";
import styles from "./styles/Filter.module.css";

function Filter({ filter, setFilter }) {
  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        type="text"
        placeholder="Search..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />
    </div>
  );
}

const mapStateToProps = (state) => ({
  filter: state.filter,
});


export default connect(mapStateToProps, { setFilter })(Filter);