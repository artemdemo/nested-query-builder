import React from 'react';
import PropTypes from 'prop-types';
import classnames from 'classnames';
import RuleButtons from '../RuleButtons/RuleButtons';
import NQGroup from '../NQGroup';
import NQObject from '../NQObject';
import RuleSelector from './RuleSelector';
import { dataProp } from './ruleProps';

import './Rule.less';

class Rule extends React.PureComponent {
    onAddRule = () => {
        const { parent, parentGroup, onAddRule } = this.props;
        onAddRule(parentGroup || parent);
    };

    onAddGroup = () => {
        const { parentGroup, onAddGroup } = this.props;
        onAddGroup(parentGroup);
    };

    onDelete = () => {
        const { data, onDelete } = this.props;
        onDelete(data);
    };

    handleChange = (item) => {
        const { onChange } = this.props;
        onChange(item);
    };

    requestData = () => {
        const { onRequestData, parent } = this.props;
        return onRequestData(parent);
    };

    render() {
        const { level, parentGroup, data } = this.props;
        return (
            <div
                className={classnames({
                    'predicate-rule': true,
                    'border border-danger rounded-lg': false,
                })}
            >
                <RuleButtons
                    onAddRule={this.onAddRule}
                    onAddGroup={this.onAddGroup}
                    onDelete={this.onDelete}
                    level={level}
                    parentGroup={parentGroup}
                >
                    <RuleSelector
                        data={data}
                        onChange={this.handleChange}
                        onRequestData={this.requestData}
                    />
                </RuleButtons>
                {this.props.children}
            </div>
        );
    }
}

Rule.propTypes = {
    data: dataProp.isRequired,
    // Closest data parent - it could be object or group.
    // I need it in order to fetch predicates list from the server.
    parent: PropTypes.oneOfType([
        PropTypes.instanceOf(NQGroup),
        PropTypes.instanceOf(NQObject),
    ]),
    // Parent group.
    // I need it in order to add siblings in the same group.
    parentGroup: PropTypes.instanceOf(NQGroup),
    level: PropTypes.number,
    onChange: PropTypes.func,
    onAddRule: PropTypes.func.isRequired,
    onAddGroup: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onRequestData: PropTypes.func.isRequired,
};

Rule.defaultProps = {
    parent: null,
    parentGroup: null,
    level: 0,
    onChange: null,
};

export default Rule;
