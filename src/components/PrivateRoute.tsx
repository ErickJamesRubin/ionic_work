import React from 'react';
import { Route, Redirect, RouteProps } from 'react-router-dom';

const PrivateRoute: React.FC<RouteProps & { component: React.ComponentType<any> }> = ({ component: Component, ...rest }) => {
  const isLoggedIn = !!localStorage.getItem('auth_token');

  return (
    <Route {...rest} render={props =>
      isLoggedIn
        ? <Component {...props} />
        : <Redirect to="/login" />
    } />
  );
};

export default PrivateRoute;