import React from 'react';
import PropTypes from 'prop-types';
import moment from 'moment';
import _ from 'lodash';

// Exemple de Class Component Legacy
class UserProfile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      loading: true,
      error: null,
      lastUpdated: null
    };
    
    this.handleRefresh = this.handleRefresh.bind(this);
  }

  componentDidMount() {
    this.fetchUserData();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.userId !== this.props.userId) {
      this.fetchUserData();
    }
  }

  async fetchUserData() {
    this.setState({ loading: true, error: null });
    
    try {
      const response = await fetch(`/api/users/${this.props.userId}`);
      const data = await response.json();
      
      this.setState({
        user: data,
        loading: false,
        lastUpdated: new Date()
      });
    } catch (error) {
      this.setState({
        error: error.message,
        loading: false
      });
    }
  }

  handleRefresh() {
    this.fetchUserData();
  }

  render() {
    const { user, loading, error, lastUpdated } = this.state;
    const { theme } = this.props;

    if (loading) {
      return <div className="loading">Loading...</div>;
    }

    if (error) {
      return <div className="error">Error: {error}</div>;
    }

    if (!user) {
      return <div>No user found</div>;
    }

    // Utilisation de lodash et moment (dépendances legacy)
    const displayName = _.capitalize(user.name);
    const formattedDate = moment(lastUpdated).fromNow();

    return (
      <div className={`profile profile--${theme}`}>
        <h1>{displayName}</h1>
        <p>Email: {user.email}</p>
        <p>Last updated: {formattedDate}</p>
        <button onClick={this.handleRefresh}>
          Refresh
        </button>
      </div>
    );
  }
}

UserProfile.propTypes = {
  userId: PropTypes.string.isRequired,
  theme: PropTypes.oneOf(['light', 'dark']).isRequired
};

UserProfile.defaultProps = {
  theme: 'light'
};

export default UserProfile;
