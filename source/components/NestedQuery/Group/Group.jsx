import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import GroupOperator from './GroupOperator';
import NQGroup from '../NQGroup';

import './Group.less';

class Group extends React.PureComponent {
    render() {
        const { data } = this.props;
        return (
            <div
                className={classnames({
                    group: true,
                    group_empty: data.predicates.length === 0,
                    'group_one-child': data.predicates.length === 1,
                })}
            >
                <GroupOperator data={data} />
                <div className='group-content'>
                    {this.props.children}
                </div>
            </div>
        );
    }
}

Group.propTypes = {
    data: PropTypes.instanceOf(NQGroup).isRequired,
};

Group.defaultProps = {};

export default Group;
