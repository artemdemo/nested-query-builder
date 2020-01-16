import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import NQGroup from '../NQGroup';

import './GroupOperator.less';

const GroupOperator = (props) => {
    const { data, onClick } = props;
    return (
        <button
            onClick={() => {
                onClick(data);
            }}
            className={classnames({
                'group-operator': true,
                'group-operator_empty': data.predicates.length <= 1,
            })}
        >
            {data.group_operator}
        </button>
    );
};

GroupOperator.propTypes = {
    data: PropTypes.instanceOf(NQGroup).isRequired,
    onClick: PropTypes.func.isRequired,
};

export default GroupOperator;
