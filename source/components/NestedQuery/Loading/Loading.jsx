import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

/**
 * Component that renders loading info (Loading...).
 * Will render its children when loading is `false`.
 */
const Loading = (props) => {
    const { isLoading, className } = props;
    if (isLoading) {
        return (
            <div className={classnames('form-control pl-3 pr-3', className)}>
                Loading...
            </div>
        );
    }
    return !React.Children.count(props.children) ? null : props.children;
};

Loading.propTypes = {
    isLoading: PropTypes.bool,
    className: PropTypes.string,
};

Loading.defaultProps = {
    isLoading: false,
    className: '',
};

export default Loading;
