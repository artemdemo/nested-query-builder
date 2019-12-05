import React from 'react';
import PropTypes from 'prop-types';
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
        const { parentGroup, parent, onAddGroup } = this.props;
        // If there is no `parentGroup`, then it means,
        // that we're dealing with `NQObject`, that has one child.
        // In this case I need to pass `parent` itself.
        onAddGroup(parentGroup || parent);
    };

    onDelete = () => {
        const { data, onDelete } = this.props;
        onDelete(data);
    };

    /**
     * Handle atom change
     * @param item {NQAtom|NQGroup|NQObject}
     */
    handleChange = (item) => {
        const { onChange } = this.props;
        onChange(item);
    };

    requestData = () => {
        const { onRequestData, parent } = this.props;
        return onRequestData(parent);
    };

    render() {
        const { parent, data } = this.props;
        return (
            <div className='predicate-rule'>
                <div>
                    <RuleButtons
                        onAddRule={this.onAddRule}
                        onAddGroup={this.onAddGroup}
                        onDelete={this.onDelete}
                        parent={parent}
                        data={data}
                    >
                        <RuleSelector
                            data={data}
                            onChange={this.handleChange}
                            onRequestData={this.requestData}
                        />
                    </RuleButtons>
                </div>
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
    onChange: PropTypes.func,
    onAddRule: PropTypes.func.isRequired,
    onAddGroup: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    onRequestData: PropTypes.func.isRequired,
};

Rule.defaultProps = {
    parent: null,
    parentGroup: null,
    onChange: null,
};

export default Rule;
