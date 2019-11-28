import React from 'react';
import PropTypes from 'prop-types';
import { dataProp } from './Rule/ruleProps';
import NQGroup from './NQGroup';
import NQObject from './NQObject';
import Rule from './Rule/Rule';
import { $ID } from './NQRule';
import Group from './Group/Group';
import Object from './Object/Object';
import NQAtom from './NQAtom';
import Atom from './Atom/Atom';

class Predicate extends React.PureComponent {
    ruleContent(parentPredicate, itemPredicate, level) {
        const {
            onAddRule,
            onAddGroup,
            onDelete,
            onQueryChange,
            onOperatorChange,
            onRequestRuleData,
        } = this.props;

        if (itemPredicate instanceof NQObject) {
            return (
                <Object key={itemPredicate[$ID]}>
                    <Predicate
                        itemPredicate={itemPredicate.predicate}
                        parentPredicate={itemPredicate}
                        level={level}
                        onAddRule={onAddRule}
                        onAddGroup={onAddGroup}
                        onDelete={onDelete}
                        onQueryChange={onQueryChange}
                        onOperatorChange={onOperatorChange}
                        onRequestRuleData={onRequestRuleData}
                    />
                </Object>
            );
        }
        if (itemPredicate instanceof NQAtom) {
            return (
                <Atom
                    data={itemPredicate}
                    onChange={this.handleChangeAtom}
                    validateValue={this.handleAtomValidation}
                    key={itemPredicate[$ID]}
                />
            );
        }
        return null;
    }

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
                {this.ruleContent(parentPredicate, itemPredicate, level)}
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
                                onQueryChange={onQueryChange}
                                onOperatorChange={onOperatorChange}
                                onRequestRuleData={onRequestRuleData}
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
