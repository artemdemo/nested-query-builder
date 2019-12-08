import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import GroupOperator from './GroupOperator';
import NQGroup from '../NQGroup';

import './Group.less';

const Group = (props) => {
    const { data, onOperatorChange } = props;
    return (
        <div
            className={classnames({
                group: true,
                group_warning: data.valid && data.predicates.length === 1,
                'group_more-then-one-child': data.predicates.length > 1,
                group_error: !data.valid,
            })}
        >
            <div
                className={classnames({
                    group__content: true,
                    group__content_error: !data.valid,
                    group__content_warning: data.valid && data.predicates.length === 1,
                })}
            >
                <GroupOperator
                    onClick={onOperatorChange}
                    data={data}
                />
                <div
                    className={classnames({
                        'group-content': data.predicates.length > 1,
                    })}
                >
                    {props.children}
                </div>
            </div>
        </div>
    );
};

Group.propTypes = {
    data: PropTypes.instanceOf(NQGroup).isRequired,
    onOperatorChange: PropTypes.func.isRequired,
};

Group.defaultProps = {};

export default Group;
