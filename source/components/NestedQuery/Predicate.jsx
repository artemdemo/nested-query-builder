import React from 'react';
import PropTypes from 'prop-types';
import { dataProp } from './Rule/ruleProps';
import NQGroup from './NQGroup';
import NQObject from './NQObject';
import Rule from './Rule/Rule';
import {$ID} from './NQRule';
import Group from './Group/Group';

class Predicate extends React.PureComponent {
    render() {
        const {
            itemPredicate,
            parentPredicate,
            parentGroup,
            level,
            onAddRule,
            onAddGroup,
            onDelete,
            onRequestRuleData,
            onQueryChange,
            onOperatorChange,
            ruleContent,
        } = this.props;

        if (!itemPredicate) {
            return null;
        }
        const ruleEl = (
            <Rule
                data={itemPredicate}
                parent={parentPredicate}
                parentGroup={parentGroup}
                onAddRule={onAddRule}
                onAddGroup={onAddGroup}
                onDelete={onDelete}
                onChange={(item) => {
                    onQueryChange(itemPredicate, item);
                }}
                onRequestData={(parent) => {
                    return onRequestRuleData(parent);
                }}
                level={level}
                key={itemPredicate[$ID]}
            >
                {ruleContent(parentPredicate, itemPredicate, level)}
            </Rule>
        );
        if (itemPredicate instanceof NQGroup) {
            return (
                <Group
                    data={itemPredicate}
                    onOperatorChange={onOperatorChange}
                    key={itemPredicate[$ID]}
                >
                    {itemPredicate.predicates
                        .map(item => (
                            <Predicate
                                itemPredicate={item}
                                parentPredicate={parentPredicate instanceof NQObject ? parentPredicate : itemPredicate}
                                parentGroup={itemPredicate}
                                level={level + 1}
                                onAddRule={onAddRule}
                                onAddGroup={onAddGroup}
                                onDelete={onDelete}
                                onQueryChange={(item) => {
                                    onQueryChange(itemPredicate, item);
                                }}
                                onOperatorChange={onOperatorChange}
                                onRequestRuleData={onRequestRuleData}
                                ruleContent={ruleContent}
                            />
                        ))}
                </Group>
            );
        }
        return ruleEl;
    }
}

Predicate.propTypes = {
    itemPredicate: dataProp,
    parentPredicate: PropTypes.oneOfType([
        PropTypes.instanceOf(NQGroup),
        PropTypes.instanceOf(NQObject),
    ]),
    parentGroup: PropTypes.instanceOf(NQGroup),
    level: PropTypes.number,
    onAddRule: PropTypes.func.isRequired,
    onAddGroup: PropTypes.func.isRequired,
    onDelete: PropTypes.func.isRequired,
    ruleContent: PropTypes.func.isRequired,
    onQueryChange: PropTypes.func.isRequired,
    onOperatorChange: PropTypes.func.isRequired,
    onRequestRuleData: PropTypes.func.isRequired,
};

Predicate.defaultProps = {
    itemPredicate: null,
    parentPredicate: null,
    parentGroup: null,
    level: 0,
};

export default Predicate;
