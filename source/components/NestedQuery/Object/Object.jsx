import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';

import './Object.less';

class Object extends React.PureComponent {
    render() {
        return (
            <div
                className={classnames({
                    object: true,
                })}
            >
                {this.props.children}
            </div>
        );
    }
}

Object.propTypes = {};

Object.defaultProps = {};

export default Object;
